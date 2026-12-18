---
title: "Lazy Agents Answer Against Their Own Beliefs: Reinforcement Learning with Verifiable Beliefs Teaches Them to Act on What They Believe"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.32884"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:29:17+00:00"
tags: []
---

# Lazy Agents Answer Against Their Own Beliefs: Reinforcement Learning with Verifiable Beliefs Teaches Them to Act on What They Believe

_Original: https://arxiv.org/pdf/2611.32884_

**Richmond Sin Jing Xuan***∗*, **Peilin Feng***∗*, **Wenbin Wang**, **Soujanya Poria**

DeCLaRe Lab, Nanyang Technological University, Singapore

*∗*Equal contribution

## Abstract

AI agents on long-horizon tasks often stop too soon and commit to an answer before they have enough evidence, a behavior often called laziness. We find that the agents commit after a few steps with most of their budget left. Neither a larger budget nor a stated belief changes this. When they state their belief as a line of possible answers, they commit even while this line still names several answers, and the line often names a single answer before the evidence does. An outcome reward cannot teach the agent when to commit, because a lucky guess receives the same reward as an answer backed by evidence. During training, however, the simulator knows how the hidden answer produces the evidence and can compute the exact posterior over the answer at every step. We propose **Reinforcement Learning with Verifiable Beliefs (RLVB**), which rewards the agent for taking further steps while this posterior allows several answers and for committing once the evidence is sufficient. The reward needs no judge, critic, or reward model. While the reward never reads the belief line of the agent, the update still trains this line together with the action. Only training needs the posterior, so at test time, the agent acts on its own belief and also works in open-ended worlds where no posterior exists. We also introduce Pro-Worlds, a visual puzzle benchmark where the agent views a large world through a small window and must decide when it has seen enough. We evaluate three vision-language models on three benchmarks, two of them unseen in training. With the standard move budget of each benchmark, RLVB improves on the base model in all nine settings by 17.1% on average, also with expectation-maximization (EM) as the learner. Under the outcome reward, GRPO and PPO have lower accuracy than the base model on average. RLVB also outperforms PPO with a process reward from an LLM judge on average. With a larger budget of 150 moves, RLVB outperforms the base model with a belief line and PPO with the judged reward in all nine settings, by 21.4 and 16.5% on average, and its average accuracy on Pro-Worlds rises from 30.2 to 50.6%. The gain is largest where the base agent commits early and its own steps can reach the evidence. The trained agent takes more steps for three reasons. First, it rarely answers while moves remain, the evidence is insufficient and its belief line still names several answers: on Pro-Worlds, 1 to 2% of its answers come this way, against 59 to 94% for the base model. Second, its line less often names a single answer before the evidence does, although its single answers are not more often right. Third, after its line names one answer, it often takes further steps, which can still reach sufficient evidence when the line named this answer too early. A gate in the harness that enforces only the first change recovers part of the gain. The trained agent still acts on a wrong belief when it misreads its observations, so we expect better results with better perception.

z **Date:** December 9, 2026 § **Code:** https://github.com/declare-lab/RLVB

## 1 Introduction

Agents that work over long horizons are now used in games, embodied settings, and other interactive environments (Yao et al., 2023; Yang et al., 2025; Wang et al., 2025a,b). Such an agent must keep working until it has gathered sufficient evidence to act (Bajcsy, 1988; Das et al., 2018). However, current agents often stop too early (Laban et al., 2026; Liu et al., 2026; Cuadron et al., 2025) and answer with a guess, a behavior called laziness (Ma and Liu, 2025). For example, in the cups task in figure 1, the agent lifts one cup at a time to find a hidden object. After two lifts, the evidence is not yet sufficient because the object could still be under either of two cups, so the agent should lift another cup. In our experiments, however, the untrained base models often guess even after they write that several cups remain possible.

The agent must find the red cylinder. The agent has lifted cup 1, which hides a green cylinder, and cup 3, which is empty. The red cylinder is therefore under cup 2 or cup 4, each with probability one half.

Turn at this history RLVB (posterior) Truth Outcome

Possible: Action belief action Reward belief reward

*−*0*.*07 *−*0*.***07** 0*.*00 1*/*2 later cups 2, 4 LIFT 2 *−*2*.*64 *−*2*.*64 0*.*00 1*/*4 later all LIFT 2 cups 2, 4 SUBMIT 4 *−*0*.*07 *−*7*.*42 *−*7*.*49 1*/*2 1 or 0 SUBMIT 4 *−*9*.*92 *−*7*.*42 *−*17*.*34 **1 or 0** 1 or 0 cup 4

**Figure 1 Posterior process rewards on a real scene of the cups task.** After the agent has lifted cups 1 and 3, the

table lists four alternative turns, which RLVB scores against the exact posterior. *Truth* is the share of true claims in the belief, as scored by a judge that sees the hidden answer. *Outcome* is the final reward, which a LIFT receives only later, while a guess at SUBMIT 4 receives 1 or 0 by luck. The RLVB scores in the table add the belief term and the action term of equation (5), while the reported RLVB is trained with the action term alone.

At every turn, an evidence-seeking agent should keep a belief that matches the evidence. It should take steps aimed at what this belief leaves open, and commit only when the belief identifies the answer. This skill of knowing how much one knows and acting on it is called metacognition (Flavell, 1979), which consists of monitoring what one knows and controlling what one does with it (Nelson and Narens, 1990). Language models can often recognize what they know (Kadavath et al., 2022), but the base models in our evaluations still commit too early. Our prompts tell them to commit only when the evidence identifies the answer. Yet even when they write a belief line before each action, they do not act on this line. With 150 moves on HiddenGames and Pro-Worlds, 15 to 94% of their answers come while moves remain, the evidence is insufficient and the line still names several answers. With this budget, they also give 65 to 97% of their HiddenGames answers before their evidence is sufficient (table 2). Some of these answers are a failure of control, as the agent commits while its line still names several answers. Others are a failure of monitoring, as the line names a single answer before the evidence identifies it, and the agent commits on this line.

An alternative to training is a harness check that rejects the first answer and sends it back to the same untrained model. As section 4.6 shows, the model still commits early after this check, because the harness cannot tell whether the evidence is sufficient. Whether the evidence identifies the answer depends on what

the agent has observed, and only the agent sees these observations. Like the harness, a user who receives an answer usually does not see these observations and cannot check how the agent reached it. The decision to commit must therefore come from the agent’s own belief. Training an agent to make this decision reliably over a long horizon, so that its answers are both correct and backed by sufficient evidence, is a central problem in agentic reinforcement learning (RL).

RL with verifiable rewards (RLVR) (Lambert et al., 2025) is a common way to train large language models on math (Shao et al., 2024; Zeng et al., 2025; Liu et al., 2025; Yu et al., 2025) and code (Le et al., 2022; Gehring et al., 2025; Wei et al., 2025) tasks. A verifier checks the final answer and rewards the model when the answer is correct (Guo et al., 2025; Kimi Team, 2025). Recent work trains multi-turn agents with the same kind of framework (Zhou et al., 2024; Bai et al., 2024; Jin et al., 2025; Wang et al., 2025b,a; Feng et al., 2025). Over a long horizon, however, a reward on the final answer cannot tell which steps helped and which steps caused a failure (Minsky, 1961; Sutton and Barto, 2018). For example, a lucky guess is reinforced as fully as an answer supported by the evidence, while a careful search is penalized whenever the episode ends without a correct answer. In practice, agents tend to answer before the evidence supports the final answer (Laban et al., 2026; Liu et al., 2026) or fall back on fixed patterns that ignore the evidence (Wang et al., 2025b, 2026b). RL with the outcome reward lowers the accuracy of the base models on average (table 1).

To credit single steps, recent work returns to the PPO framework (Schulman et al., 2017) and rewards every step with a process reward (Uesato et al., 2022; Lightman et al., 2024). This reward is often given by a process reward model or an LLM judge (Cui et al., 2026; Khalifa et al., 2026). Yet the critic of PPO is fitted to outcomes that depend on the hidden target, so the value of a step is hard to estimate. An LLM judge that sees the target also depends on it, so the judge may reward a lucky guess and penalize a correct but still uncertain belief, as figure 2(b) shows. Calling the judge at every step and training the critic next to the policy also make training more expensive.

Agentic RL usually trains in a sandbox simulator (Wang et al., 2025b,a; Feng et al., 2025). In addition to whether the final answer is correct, the simulator knows the hidden target and what each action reveals about it. Prior work passes this privileged information to a teacher or a critic (Pinto et al., 2018; Chen et al., 2019; Choudhury and Sodhi, 2025). In evidence-gathering tasks, the simulator can also use this information to compute the exact posterior over the hidden answer after every step. This posterior is the belief state (Åström, 1965; Kaelbling et al., 1998), the belief that the evidence supports, so the simulator can verify the agent’s belief against it. Because this posterior shows whether the agent should take further steps or answer, verifying the agent’s belief against it also verifies the decision to commit. Verifying the belief after every step, in addition to the final answer, extends RLVR to **Reinforcement Learning with Verifiable Beliefs** (**RLVB**).

During training, the agent learns from the exact posterior when to commit and when to keep working. The turn’s reward compares the agent’s next action to the action a teacher chooses by looking ahead on the exact posterior (Howard, 1966). Because this reward depends on the evidence the agent has gathered, it is low for an answer given before the evidence is sufficient, even if this answer is correct. For example, cups 2 and 4 are still possible in figure 1, so lifting another cup gets a reward close to zero. In contrast, answering cup 4 gets about *−*7, whether or not the object is under cup 4. The same reward also scores which step the agent chooses next. Before each action, the agent states the answers it still sees as possible, such as Possible: cups 2, 4. This belief line shows whether the agent thinks it has sufficient evidence. The reward does not use this line, but the update raises the likelihood of the whole turn and so still trains the line along with the action. As section 4.6 shows, the trained agent then rarely commits while the line names several answers, and its line less often names a single answer too early. The reward can also score the stated belief against the posterior, but adding this belief term does not raise accuracy, as section 4.4 shows. To learn from this reward, the agent samples several of its own turns at each history and makes the higher-reward turns more likely. The learner uses either a policy gradient that compares turns within a group, as in GRPO (Shao et al., 2024), or expectation maximization (EM) (Dempster et al., 1977). RLVB needs no judge, critic or reward model because the posterior is exact. At each turn, we give every method its full history of actions and observations, so no method has to remember what it has explored. We need the posterior only during training, while at test time the agent acts from its history alone. As a result, we can also test the agent on RoboQuest, where the belief is open-ended and no posterior exists.

We have three main findings. First, even with 150 moves instead of the standard budget, the base agents stop after a few steps and often commit before the evidence is sufficient (section 4.3). Second, the base agents commit early even when they state a belief, in two ways: they commit while their belief line still names several answers, and their line names a single answer before the evidence identifies it. Third, with RLVB, the agent mostly keeps working until its belief line names one answer. Its line also names a single answer too early less often, although its single answers are not more often right. After its line names one answer, it often takes further steps, and when the line named this answer too early, these steps reach sufficient evidence in almost all such episodes on the Tabletop tasks. A gate in the harness that holds every answer while the line names several answers removes the first failure from the base agents, but on the Tabletop tasks and Pro-Worlds it recovers only 20 to 53% of RLVB’s gain, because their line then often names a single answer too early. Its steps are not more informative, and none of these changes depends on how well the model reads its evidence, so a model that reads its evidence better should give better answers. Although the belief in RoboQuest is open-ended and can be vague, RLVB still improves the base model in every setting there.

Our contributions are:

- **RLVB**. We use the simulator’s privileged information to compute the exact posterior after every step and turn this posterior into a process reward. This reward scores each action against a teacher acting on the exact posterior. The policy learns from this reward using policy gradient or EM. RLVB needs no judge, critic or reward model. The update also trains the agent’s belief line along with the action. After training, the agent rarely commits while it has insufficient evidence and its belief line still names several answers. The posterior is needed only during training. At test time, the agent acts on its own belief, so RLVB also works where the belief is open-ended and no posterior exists.

- **Experimental results.** On three vision-language models and three benchmarks, RLVB improves the base model in all nine settings with the standard budget, by 17.1% on average and by 11.0% with EM as the learner. It outperforms SFT and RL with the outcome reward in every setting. Without a value network or a judge, it also outperforms PPO with a process reward from an LLM judge in eight of the nine settings, and by 9.2% on average over all nine. With 150 moves, RLVB outperforms both the base model with a belief line and PPO with the judged reward in all nine settings, by 21.4 and 16.5% on average. It also gives far fewer answers before the evidence is sufficient (table 41).

- **Why the training helps.** With the standard budget, stating a belief lowers the share of early answers of the base agents by more than 5% in four of the nine settings. With a belief line, they still give 46.0 to 100% of their answers before the evidence is sufficient under either budget (tables 56 to 58). When they write this line, they often answer while the evidence is insufficient and the line still names several answers. On the Tabletop tasks and Pro-Worlds, at most 2.3% of the answers of RLVB come this way, against 15 to 94% for the base agents (table 35). With 150 moves, the base agents still stop after a few steps. Because RLVB rarely commits on such turns, it uses the extra moves and answers with sufficient evidence more often than the base model with a belief line on all three benchmarks. The larger budget raises the accuracy of RLVB most on Pro-Worlds (section 4.3). The belief line of RLVB is not more often right than that of the base model with a belief line, but it less often names a single answer too early, and on most tasks its steps add about as much evidence. RLVB therefore gains accuracy because it waits until its belief line names one answer, because this line less often names one answer before the evidence does, and because it often takes further steps after a one-answer line. When its steps cannot reach sufficient evidence, waiting does not help, and RLVB can keep working until the turn limit (section 5). Waiting also does not help when the agent misreads an observation.

- **Pro-Worlds Benchmark.** We introduce Pro-Worlds, a new benchmark of visual puzzles in which the agent sees a large world only through a small window. The agent moves this window and must decide when it has seen enough to answer. Pro-Worlds tests this decision in visual worlds never seen in training.

## 2 Related Work

RL with outcome rewards has improved language models’ **RL for language and vision-language agents.** reasoning (Guo et al., 2025; Kimi Team, 2025; Shao et al., 2024; Yu et al., 2025). Self-training methods also

learn from the outcome, as they sample the model’s own rationales and keep those that reach a correct answer (Zelikman et al., 2022; Singh et al., 2024). For multi-turn agents, RAGEN (Wang et al., 2025b) finds that sparse and delayed rewards fail to reinforce the reasoning at each step. To give finer credit, GiGPO (Feng et al., 2025) groups steps that share a state. VAGEN (Wang et al., 2025a) adds a turn-level reward for the agent’s estimate of the world state. The rewards of GiGPO and VAGEN still come from the outcome or a learned estimate. In contrast, RLVB computes its rewards from the exact posterior.

Process reward models score each step of a solution instead of only the final an- **Process rewards.** swer (Lightman et al., 2024). Most are trained on human or Monte Carlo labels, and their quality depends on how these labels are made (Zhang et al., 2025). Others learn from outcomes alone (Cui et al., 2026), reason before they judge (Khalifa et al., 2026), or derive the step reward from a regularized RL objective (Yao et al., 2026). Closer to our setting, PRInTS (Lee et al., 2026) learns a reward model for long-horizon information seeking. In contrast to these methods, our process reward is computed exactly by the environment, so it needs no reward model, no judge and no step labels.

The belief state, the posterior over the hidden state, is a **Belief states and information gathering.** sufficient statistic for acting under partial observability (Åström, 1965; Kaelbling et al., 1998). The value of an evidence-gathering action is the information gained from it (Howard, 1966; Lindley, 1956). BED- LLM (Choudhury et al., 2026) uses this value to ask the questions with the highest expected information gain at test time. Bayesian teaching (Qiu et al., 2026) fine-tunes a model to imitate a Bayesian assistant. CURIO (Wan et al., 2025) and ECHO (Nath et al., 2026) reward each turn in a multi-turn interaction by how much it improves a belief over a hidden variable. Unlike BED-LLM, Bayesian teaching, CURIO and ECHO, RLVB uses a lookahead on the exact posterior to value the decision to stop. It also compares several turns at the same history, so it credits each decision only against alternatives under the same evidence. Agent- BRACE (Singh et al., 2026) is closest to our work. It trains an agent in text environments to state its belief as claims about the environment, each with a certainty word. Its policy acts on this belief instead of the history. An LLM judge grades these claims against the true hidden state. As a result, when two answers are equally likely, the judge rewards a claim that names only the true answer, just as an outcome reward rewards a lucky guess. In RLVB, the agent is a vision-language model, acts on its full history, and states the answers it still sees as possible. Because the exact posterior scores its action and can also score this belief, the reward is verifiable and needs no judge.

## 3 Method

Figure 2 compares the three RL frameworks of section 1 on the cups task. GRPO (Shao et al., 2024) learns from the outcome reward and gives every step the advantage of its trajectory. PPO (Schulman et al., 2017) with an LLM judge learns from a process reward given to every step by the judge, which sees the target. RLVB learns from a process reward given to every step by the exact posterior. The outcome and the judge both depend on which cup happens to hide the object, while the posterior depends only on the evidence the agent has gathered. Two turns of one agent with the same action and the same evidence therefore receive the same reward from RLVB, while GRPO and PPO with an LLM judge can give them different rewards. Section 3.1 formulates the problem, sections 3.2 and 3.3 define the posterior teacher and its process reward, and section 3.4 trains the agent on this reward.

### 3.1 Problem formulation

Unlike the agent, a simulator knows the hidden target of the task and what each action **Exact posterior.** reveals about it. Prior work passes this privileged information to a teacher or a critic as the true state (Pinto et al., 2018; Chen et al., 2019; Choudhury and Sodhi, 2025), while we use it to compute the exact posterior over what the agent cannot see. Each task has a hidden target *θ ∈*Θ drawn from a prior *p*0, a correct answer *y∗*(*θ*) *∈Y*, and evidence actions *at ∈A* with observations *ot ∼p*(*· | θ, a*1:*t*). In the cups task of figure 2, *θ* is the cup hiding the red cylinder, an evidence action lifts a cup, and an answer names a cup. The simulators

## GRPO Credit per trajectory

**RLVB (ours) Credit per step, scored by the exact posterior**

## Trajectories

## Rewards

## Example trajectory

LIFT 1

LIFT 3

SUBMIT 4

## ✓

G1

A1

A1

A1

⋮ ⋮ ⋮ ⋮

## Exact

LIFT 1

LIFT 3

SUBMIT 2

## posterior bt

✗ Gn

## An

## An

## An

*Ai* = (*Gi* − *G*) / *σ*

## Sample N turns

**PPO Credit per step, scored by a judge that sees θ**

## Trajectory

LIFT 1

LIFT 3

SUBMIT 4

## ✓

## G

all

{2,3,4}

{4}

*πk*

*z*1 think

*z*2 think

## LLM judge

## Policy

*z*3 think

r1

r2

r3

## update

*z*4 think

sees *θ*

LIFT 1

LIFT 3

LIFT 2

SUBMIT 4

✓

all

{2,3,4}

{2,4}

{4}

*h*1 *h*2 h3 *h*4

## Posterior teacher

## Policy update

*B*\*

*π*\*(*u* | *b*3) 3

*wi* = *Ri* − *R*

h3

*xi* = (*zi*, *βi*, *ui*)

∇*φ* Σ*iwi* log *πφ*(*xi* | *h*3)

2 4 2 4 LIFT SUBMIT

*xi*∼*πk*(· | *h*3)

## Scoring by the teacher

*πk*

*πk*+1

*βi* *ui*

belief action

+ = R1 *x*1

*x*1 LIFT 2

w1 *x*1

+ = R2 *x*2

*x*2 LIFT 2

w2 *x*2

+ = R3 *x*3

*x*3 SUBMIT 4

w3 *x*3

+ = R4 *x*4

*x*4 SUBMIT 4

w4 *x*4

**Figure 2 Three RL frameworks on the cups task.** The red cylinder *θ* is under cup 4. (a) GRPO gives every step the advantage of its trajectory. As a result, the two lifts that the trajectories share get opposite credit, which depends only on the final guess. (b) In PPO with an LLM judge, the judge sees *θ* and scores each step. It penalizes the correct belief all and rewards the lucky guess {4}. (c) RLVB scores the action of each turn sampled at *h*3 against the teacher policy *π∗*, which acts on the exact posterior, and raises the turns with a reward above the group mean. The figure also shows a variant that scores each belief line against the answers still allowed by the evidence, *B∗* 3= *{*2*,* 4*}*. We report this variant as an ablation.

of HiddenGames, Pro-Worlds and the Mastermind training task (section 4.1) enumerate Θ, and before every step *t* they compute the exact posterior

*bt*(*θ*) *∝p*0(*θ*)Q

*s\<tp*(*os | θ, a*1:*s*)*.* (1)

Since all these tasks have deterministic observations, *bt* is *p*0 restricted to the targets consistent with every observation. We write *bt*(*y*) for the posterior probability that *y* is correct, *bt*(*Y* ) for the mass of a set *Y ⊆Y*, and *B∗* *t*= *{y ∈Y* : *bt*(*y*) *\>* 0*}* for the answers still allowed by the evidence. We drop the index *t* when the history is clear. In figure 2(c), lifting cups 1 and 3 leaves *B∗* 3= *{*2*,* 4*}*.

The agent is a vision-language model *πϕ* that reasons before it acts (Wei et al., 2022; Guo et al., **Agent.** 2025). At turn *t*, it reads the task instruction and its history *ht* and writes a turn *xt* = (*zt, βt, ut*) *∼πϕ*(*· | ht*). The turn consists of a reasoning *zt* in the agent’s thinking block, a belief line *βt* and an action *ut ∈A ∪Y*. The belief line names the set *Bt* of answers still possible in the agent’s view. It is exact if it names exactly the answers allowed by the evidence, too narrow if it rules out one of them, and too wide if it keeps an answer ruled out by the evidence. At *h*3 in figure 2, the line Possible: cups 2, 4 is exact, Possible: cup 4 is too narrow and the open line Possible: all is too wide. The history holds the past actions and observations and the last belief line of the agent. Because the history keeps no earlier reasoning, the belief line carries the agent’s belief from one turn to the next. We call *dt* = (*βt, ut*) the decision of the turn and treat *zt* as a latent variable.

The agent and a task form a partially observable Markov decision process (POMDP) (Kaelbling **Objective.** et al., 1998) whose hidden variable *θ* stays fixed during an episode. An answer *y* at step *T*stop ends the episode with the outcome reward *c*(*t*) = *e−λt/T,* *y* = *y∗*(*θ*)   *G* = *c*(*T*stop) 1 (2) *,*

where *c*(*t*) is the time discount with the rate *λ*, and *T* is the step limit. An episode without an answer earns 0. An optimal agent decides using only *bt* and *t*, because (*bt, t*) is a sufficient statistic of *ht* for E\[*G*\] (Åström, 1965). Choosing when to answer is an optimal stopping problem on (*bt, t*) (Wald, 1947; Chow et al., 1971). We want the agent to learn this stopping decision, so that it keeps going while it has insufficient evidence and answers once it has sufficient evidence. The exact posterior lets us value every action with a lookahead on *bt* and verify every belief line against *B∗* *t*. Sections 3.2 and 3.3 turn this action value and belief line check

into a reward for each step. The action term of section 3.3 also scores which evidence action the agent picks, but improving this choice is outside the scope of this work.

### 3.2 The posterior teacher

At every history, the exact posterior gives two quantities that depend only on the evidence. One is the value of every next action, and these values define the teacher policy *π∗*that scores the action. The other is the set *B∗* *t*of answers still allowed by the evidence, which a variant of the reward also uses to check the belief line.

The teacher values an answer *y* by the log of its discounted chance of being right, and an evidence action *a* by the expected value of the posterior *ba,o*after its observation *o* (Howard, 1966):

   *Q*(*b, y*) = log *c*(*t*) ˆ*ρ*(*b*) *b*(*y*)*/b*max *,*

*Q*(*n*)(*b, a*) =P

*op*(*o | b, a*) *V* (*n−*1)(*ba,o*)*,*

*V*(*n*)(*b*) *Q*(*n*)(*b, u*)*,* = max *u*

(3)

where *b*max = max*y b*(*y*), ˆ*ρ*(*b*) is the measured answer accuracy of the agent, and *n* is the depth of the lookahead (supplementary material). In *V*(*n*), *u* ranges over the answers and the evidence-gathering actions, with *Q*(*n*)(*b, y*) = *Q*(*b, y*) for an answer *y*. The teacher answers with probability *p*ans = *σ*(∆*/τ*), where *σ* is the logistic function and ∆the value of the best answer minus that of the best evidence action. Once the evidence identifies the answer, *p*ans = 1. The teacher then chooses a specific answer or a specific evidence-gathering action by a Boltzmann distribution with temperature *τ* (Haarnoja et al., 2017):

*π∗*(*y | b*) = *p*ans softmax*y*    *Q*(*b, ·*)*/τ* *,*

(4) *π∗*(*a | b*) = (1 *−p*ans) softmax*a* *Q*(*n*)(*b, ·*)*/τ*    *.*

The teacher depends on the agent only through ˆ*ρ*, which is measured from the agent’s own answers. Where these answers are unreliable, answering has a low value and the teacher asks for more evidence (supplementary material).

In figure 2(c), *b*3 splits evenly between cups 2 and 4. Answering now is right with probability at most 1*/*2, while lifting either cup reveals where the cylinder is and lets the agent answer correctly one step later. The teacher therefore puts almost all of *π∗*(*u | b*3) on the two lifts.

### 3.3 Posterior process rewards

At the history where the agent wrote a turn, the teacher gives the turn a reward that uses the exact belief *b*, which the simulator can verify. The main term of this reward checks the action against *b*, while a second term, the belief term, directly checks the belief stated in the agent’s line:

*R*(*h, x*) = log *π∗*(*u | b*) | {z }

action

+ *S*dec + *η* (*S* + *W*) | {z }

(5) *,*

stated belief

where *η* is a small weight. The action term is the action’s log probability under the teacher, which acts on the exact belief *b*. As a result, the action term rewards taking more steps while *b* still allows several answers, and it rewards giving an answer once *b* no longer allows several answers. The agent commits when the action *u* is an answer and keeps working when *u* is an evidence action. The action term thus rewards both the decision to commit or keep working and the choice of evidence-gathering action.

The action term penalizes both answering too early and taking steps after the answer is known. Answering before the evidence is sufficient gets a very low reward (*−*7*.*42 in figure 1). Once the evidence identifies the answer, a further step has probability 0 under the teacher and gets the lowest score. The policy gradient limits this score to 20 nats below the best turn of its group, so that one very low reward cannot raise the advantages of all other turns. In our test episodes, every turn with sufficient evidence (top posterior of at least 0.95, section 4.6) also identifies the answer, so every step after the evidence becomes sufficient gets this lowest score.

**Algorithm 1** Training with posterior process rewards

**Input:** base model *π*0, training tasks, number of phases *k*max, turns per history *N*, KL limit *ε*. **Output:** trained model *πϕ*. 1: **for** *k* = 0*, . . . , k*max *−*1 **do** Fix *πk ←πϕ* and play episodes with *πk*. 2: **for** each history *h* of these episodes **do** 3: Sample *N* turns *xi ∼πk*(*· | h*) and score each by *R* in equation (5). 4: Weight the turns against each other by equation (10) or by EM. 5:

Take gradient steps on equation (9) until the KL divergence from *πk* exceeds *ε*. 6:

RLVB learns from the verifiable belief *b* through the action term, which does not use the agent’s belief line. Since the agent writes this line right before its action in every turn and the update increases the likelihood of the whole turn, the update still trains the line together with the action. As section 4.6 shows, the agent then learns to commit or keep working as its own belief line says.

The belief term is a variant that also rewards the line itself. We train RLVB with the action term alone and RLVB (EM) with both terms. In the ablation of section 4.4, adding the belief term does not raise accuracy. To score the line, the belief term reads it as the uniform distribution *bβ* over *B*, with log *bβ*(*y*) = *−m* for an answer outside *B*. It combines three scores of *β* against *b*:

=P *S*(*β*; *b*)

= *−m |B \\ B∗|/|B|,* *W*(*β*; *b*)

*S*dec(*β*; *b*) = log *π∗*(*aβ | b*)*,*

*yb*(*y*) log *bβ*(*y*)*,*

(6)

where *aβ* = arg max*u π∗*(*u | bβ*) is the teacher’s most probable action if the line were the posterior.

*S* is the log score of the line (Good, 1952), but it punishes a line that is too narrow far more than one that is too wide. On its own, *S* would teach the agent to hedge, so we score the line mainly by its implied decision through *S*dec. *S*dec is a proper scoring rule for the teacher’s decision problem (Grünwald and Dawid, 2004; Gneiting and Raftery, 2007). To counter hedging further, when a line is too wide, *W* penalizes it for the answers ruled out by the evidence. The small weight *η* on *S* + *W* breaks ties between lines that imply the same action. Both terms of *R* depend only on the posterior, the decision and the measured accuracy ˆ*ρ*. A later observation thus cannot change the reward of a turn, even when the outcome is lucky. Figure 1 gives both terms for the four turns at *h*3 in figure 2(c). The action term gives both lifts 0 and both answers *−*7*.*42, whatever their belief line. The belief term then ranks the exact line above the open line and the guess Possible: cup 4.

### 3.4 Policy update

In each of its training phases, RLVB updates the policy on single environment steps (figure 2(c) and algorithm 1). In phase *k*, a fixed copy *πk* of the model plays episodes, and at every history *h* of these episodes we sample *N* turns *xi ∼πk*(*· | h*) and score each by equation (5). In these episodes, the teacher’s action replaces the agent’s with a probability that starts at 0.5 and decays from phase to phase, as in DAgger (Ross et al., 2011). On half of the training scenes, one extra episode starts with random evidence-gathering actions, so this episode also covers states that the agent rarely reaches. At each history, the update compares the decisions of the *N* sampled turns, so a decision is credited only against alternatives under the same evidence. Trajectory RL such as GRPO (Shao et al., 2024) instead credits every step of an episode with the advantage of the whole episode, and the two gradient estimates differ in exactly this respect:

P trajectory:

P

*tAe ∇ϕ* log *πϕ*(*xe,t | he,t*)*,*

*e*

(7) *iwi ∇ϕ* log *πϕ*(*xi | h*)*,*

P step:

P

*h*

where *Ae* is shared by all the steps *t* of episode *e*, and *wi* weighs turn *i* against the other turns at *h*. In each phase, RLVB gives a turn its own reward only, because the lookahead of the teacher already values what follows. In contrast, GRPO with process supervision (Shao et al., 2024) adds the rewards of all later steps to a step.

Each phase moves the model toward the improved policy (Peters et al., 2010; Levine, 2018; Donsker and Varadhan, 1975) *qk*(*x | h*) *∝πk*(*x | h*) *eR*(*h,x*)*/α,* (8)

which maximizes E*πR −α* KL(*π ∥πk*) at every history. The model moves toward *qk* by gradient steps on the weighted log likelihood *L*(*ϕ*) = *−*P

P*N* *i*=1*wi* log *πϕ*(*xi | h*)*.* (9) *h*

We use two weightings, the first for RLVB and the second for its variant RLVB (EM). RLVB uses a policy gradient (Williams, 1992) that is group relative as in GRPO but takes as its group the *N* turns at one history. Each turn is weighted by its reward minus the mean reward of the other turns (Ahmadian et al., 2024):

1 P *wi ∝R*(*h, xi*) *−* *N−*1

*j̸*=*iR*(*h, xj*)*.* (10)

This weight is proportional to *R*(*h, xi*) *−* ̄*R*(*h*) in figure 2(c). RLVB (EM) instead uses expectation maximization (EM) (Dempster et al., 1977; Abdolmaleki et al., 2018) and weights the turns by *wi ∝eR*(*h,xi*)*/α*, normalized over the history. These normalized weights estimate *qk* itself. At a high temperature, the EM weights minus their mean become proportional to the weights of RLVB, so the two weightings belong to one family (supplementary material). To keep each step small, a phase ends when KL(*πk ∥πϕ*) exceeds *ε*. Each phase is then one step of policy mirror descent on *R* (Lan, 2023; Tomar et al., 2022). With both weightings, a turn gets no positive weight if the teacher rejects its action. This happens when *π∗*(*u | b*) *\< π∗*(*u*best *| b*)*/*20, where *u*best is the teacher’s most probable action. In addition, for the Qwen3-VL models, a small length reward favors the shorter reasoning among correct turns (defined in the supplementary material), as in Kimi k1.5 (Kimi Team, 2025). The supplementary material gives the rules for sampling, acceptance and fitting. We use the simulator, the exact posterior and the teacher only during training, to compute the reward. The teacher also picks some of the actions in the sampled training episodes. At test time, no benchmark gives the agent a posterior, and like every other method, the agent receives only its history *ht*. The agent learns to act on its own belief line (section 4.6). On RoboQuest, where the belief is open-ended and the posterior cannot be computed, it also rarely answers while its line names several answers (table 11). On HiddenGames and Pro-Worlds, we also compute the posterior at test time, but only to analyze the agent’s answers.

## 4 Experiments

### 4.1 Benchmarks

We evaluate on three benchmarks: HiddenGames, Pro-Worlds and RoboQuest (Liu et al., 2026). In all three benchmarks the answer is hidden, so the agent must take actions to collect evidence and decide when it has seen enough to answer.

HiddenGames consists of seven tasks from existing agent benchmarks. These tasks are **HiddenGames.** MineSweeper (Wang et al., 2026a), MiniGrid KeyCorridor (Chevalier-Boisvert et al., 2023), FrozenLake and Sokoban (Wang et al., 2025a), and three Tabletop tasks rendered in ManiSkill3 (Tao et al., 2025). We train on these seven tasks and on a Mastermind task that we use only for training. We test on 756 games of the seven tasks, whose seeds, maps and colors are never seen in training.

We introduce Pro-Worlds to test transfer to out-of-domain visual tasks and, in particular, **Pro-Worlds.** how visual agents gather, retain and combine evidence before they commit to an answer. In each game, the agent sees a larger world through a small window, which shows one site of the world at a time. The agent moves the window to collect evidence and must decide when it has seen enough to answer. It can make at most 35 moves before naming one of eight candidates (ten in Jigsaw) as its answer. We compute the exact posterior of each game from its game engine. A teacher that acts on this posterior solves every game in 14.7 moves on average. This teacher is the reference in table 1. We test on 15 games (Face, Jigsaw, Kaleidoscope, Bird, Fish, Recipe, Turtle, Balloon, Rocket, Bell, Bee, Candle, Sailboat, Barn and Lantern), with 20 plays of each.

RoboQuest tests whether RLVB works when the belief is open-ended. In HiddenGames and **RoboQuest.** Pro-Worlds, the hidden answer comes from a finite list of possible answers, so the belief is a distribution over this finite set, which the simulator can compute exactly. In RoboQuest, in contrast, the possible states of the simulated kitchen cannot be listed. Many answers are actions in the scene that do not come from a list. As a result, the belief in RoboQuest can be vague and has no exact posterior. The agent writes the belief as free text, such as Possible: blue water bottle may be in drawer 2 or another compartment. We use the ten mobile manipulation tasks from RoboQuest (Liu et al., 2026), which take place in simulated kitchens and require search, inspection and interactive testing, such as finding the odd parcel by weighing. We use the text version, in which the simulator describes in words what each action finds. We test on 50 games for each task. The supplementary material gives more details about all three benchmarks.

### 4.2 Experiment Setup

We train three open-source vision-language models: Qwen3-VL-4B-Thinking and Qwen3-VL-8B- **Models.** Thinking (Bai et al., 2025), and Qwen3.5-4B (Qwen Team, 2026).

*Base* is the untrained model and outputs only an action. *Base (w/ belief)* is the same model **Baselines.** with a belief line before the action. We compare two groups of trained baselines. The first group acts without a belief and learns from whole episodes. *SFT* fine-tunes the base model on the teacher’s actions in winning games, while *GRPO (action-only)* (Shao et al., 2024) and *PPO (action-only)* (Schulman et al., 2017) train on each episode’s outcome reward. *PPO (action-only)* also learns a critic. The second group learns from a process reward. In *PPO (belief + action)*, the model writes its belief as short claims with certainty words and then an action. PPO trains this model with two rewards. The first is the episode’s outcome reward, which a learned value function carries back to every turn. This outcome reward is the only reward for the decision to continue or answer. The second comes from an LLM judge (DeepSeek V4.1 Flash (DeepSeek-AI, 2026)), which at each turn rewards the belief by checking its claims against the newest observation and the true hidden state. Both rewards are based on the true hidden state, while the reward of RLVB is based on the evidence. As a result, the outcome reward gives the full reward to a correct guess, and the judge also rewards a true claim that the evidence does not support. Like GRPO and PPO in the first group, PPO (belief + action) samples whole episodes and learns from one outcome per episode. In contrast, RLVB samples multiple turns at each history and rewards each turn against the exact posterior. We also compare against *On-policy* *DAgger*, the closest baseline to RLVB. It is our variant of DAgger (Ross et al., 2011). Like RLVB, it learns from the same posterior teacher, plays its own episodes, and performs the same number of updates. We call it on-policy because it trains on the histories of its own episodes, which it samples in phases as RLVB does (section S). Its training is the same as for RLVB except the loss, which uses no reward and fine-tunes the agent to match the teacher’s best action at the histories it reaches. All methods train LoRA adapters (Hu et al., 2022) for up to 50 updates on the same tasks. At every turn, every method receives the full history of its actions and observations but not its earlier reasoning. The supplementary material lists the settings of RLVB.

We test the adapter from the last update of each training run and repeat each test three times **Metrics.** with different sampling seeds. Accuracy is the share of episodes ending with the correct answer (on Sokoban and FrozenLake, with the goal reached), and we report its mean over the three test runs1. We test every trained model with two move budgets: the standard budget of each benchmark (35 moves on Pro-Worlds) and 150 moves on every task. Because a move is a turn that gathers evidence, the test with 150 moves allows 152 turns so that the agent can still answer after its last move. All other test settings stay the same. The comparison of methods and the ablation use the standard budget, and table 1 also gives the main methods with 150 moves. The analyses of how the agents behave use 150 moves. Tables and figures with only the standard budget start their caption with \[Standard budget\]. We compare methods with a paired t-test over the test games, in which each game’s accuracy is averaged over the three runs.

### 4.3 Main results

Table 1 reports the accuracy of every method.

Qwen3-VL-8B-Thinking Qwen3-VL-4B-Thinking Qwen3.5-4B All nine

Method Belief HiddenGames Pro-Worlds RoboQuest HiddenGames Pro-Worlds RoboQuest HiddenGames Pro-Worlds RoboQuest Mean

**Standard budget of each benchmark (35 moves on Pro-Worlds)** *Reference* Posterior teacher 97.8 100.0 – 97.8 100.0 – 97.8 100.0 – –

*Base* Base 23.0 13.9 35.5 25.0 17.1 27.9 25.9 21.7 40.5 25.6 Base (w/ belief) 23.9 +0.9 20.4 +6.5 39.8 +4.3 25.0 +0.0 19.7 +2.6 33.7 +5.8 38.1 +12.2 23.9 +2.2 41.3 +0.8 29.5 +3.9

![Equation 1](assets/lazy-agents-answer-against-their-own-beliefs-reinforcement-learning-with-verifia-25fddea1/eq-01.png)

*Baselines without a process reward* SFT (action-only) 27.0 +4.0 19.3 +5.4 42.5 +7.0 30.6 +5.6 19.4 +2.3 34.5 +6.6 26.9 +1.0 13.6 *−*8.1 38.3 *−*2.2 28.0 +2.4 PPO (action-only) 24.1 +1.1 17.0 +3.1 40.7 +5.2 26.5 +1.5 14.4 *−*2.7 20.9 *−*7.0 22.9 *−*3.0 11.6 *−*10.1 12.6 *−*27.9 21.2 *−*4.4 GRPO (action-only) 22.9 *−*0.1 14.4 +0.5 35.1 *−*0.4 25.0 +0.0 15.1 *−*2.0 22.8 *−*5.1 32.5 +6.6 15.1 *−*6.6 36.9 *−*3.6 24.4 *−*1.2

*Baseline with a belief-based process reward* **57.1** +16.6 PPO (belief + action) 26.4 +3.4 16.9 +3.0 51.4 +15.9 25.9 +0.9 15.1 *−*2.0 38.7 +10.8 40.6 +14.7 29.1 +7.4 33.5 +7.9

![Equation 2](assets/lazy-agents-answer-against-their-own-beliefs-reinforcement-learning-with-verifia-25fddea1/eq-02.png)

*Ours* **32.4** +18.5 RLVB (EM) 29.0 +6.0 46.9 +11.4 32.9 +7.9 23.1 +6.0 42.6 +14.7 44.5 +18.6 30.8 +9.1 46.9 +6.4 36.6 +11.0 **31.1** +8.1 29.9 +16.0 **62.7** +27.2 **36.2** +11.2 **28.7** +11.6 **61.2** +33.3 **48.5** +22.6 **32.1** +10.4 **42.7** +17.1 54.0 +13.5 RLVB

![Equation 3](assets/lazy-agents-answer-against-their-own-beliefs-reinforcement-learning-with-verifia-25fddea1/eq-03.png)

**150 moves on every task** *Base* Base (w/ belief) 27.5 +4.5 17.7 +3.8 39.0 +3.5 27.1 +2.1 18.3 +1.2 34.0 +6.1 43.7 +17.8 26.1 +4.4 43.5 +3.0 30.8 +5.2

![Equation 4](assets/lazy-agents-answer-against-their-own-beliefs-reinforcement-learning-with-verifia-25fddea1/eq-04.png)

*Baseline with a belief-based process reward* PPO (belief + action) 31.0 +8.0 14.7 +0.8 51.4 +15.9 27.2 +2.2 14.0 *−*3.1 39.0 +11.1 46.3 +20.4 39.2 +17.5 58.0 +17.5 35.6 +10.0

![Equation 5](assets/lazy-agents-answer-against-their-own-beliefs-reinforcement-learning-with-verifia-25fddea1/eq-05.png)

*Baseline with the posterior teacher* On-policy DAgger 34.2 +11.2 32.3 +18.4 38.9 +3.4 36.0 +11.0 29.4 +12.3 49.2 +21.3 46.1 +20.2 29.2 +7.5 39.0 *−*1.5 37.1 +11.5

![Equation 6](assets/lazy-agents-answer-against-their-own-beliefs-reinforcement-learning-with-verifia-25fddea1/eq-06.png)

*Ours* **34.7** +11.7 **53.1** +39.2 **65.5** +30.0 **39.9** +14.9 **44.6** +27.5 **63.9** +36.0 **50.7** +24.8 **54.0** +32.3 **63.1** +22.6 **52.2** +26.6 RLVB

![Equation 7](assets/lazy-agents-answer-against-their-own-beliefs-reinforcement-learning-with-verifia-25fddea1/eq-07.png)

**Table 1 Accuracy (%) of three vision-language models on the three benchmarks.** HiddenGames tests unseen games of the training tasks. Pro-Worlds and RoboQuest are never seen in training. The rows group methods by their training signal: none, imitation or outcome reward, a belief-based process reward from an LLM judge, posterior teacher actions (On-policy DAgger), and posterior teacher reward (RLVB). On-policy DAgger fine-tunes its actions to match the same teacher’s best action at the histories from its own episodes (section S). A check mark under Belief means that the agent states a belief before each action. Numbers are means over three sampling seeds. Small numbers give the change against Base with the standard budget, in green for the shaded RLVB rows. *Mean*: the mean over the nine settings. Bold marks the best method in each column, separately for each budget. The posterior teacher acts on the exact posterior, so it has no entry on RoboQuest, where this posterior is not available, and no mean.

Stating a belief helps even without training, as Base (w/ belief) is better than Base in **Stating a belief.** eight of the nine settings and by 3.9% on average. The largest gain is on HiddenGames with Qwen3.5-4B. However, stating a belief does not stop early answers. Base (w/ belief) still commits on many turns where the evidence is insufficient and its own belief line still names several answers (section 4.6).

With the standard budget, RLVB or RLVB (EM) is the best method in **Comparison with the baselines.** eight of the nine columns of table 1, and RLVB has the highest mean accuracy. Both learners outperform Base, SFT, GRPO and PPO (action-only) in every setting. RLVB gains 17.1% over Base on average, in comparison to 11.0% for RLVB (EM). These gains transfer to Pro-Worlds and RoboQuest, the two benchmarks never seen in training. In contrast to the gains of both learners, the outcome reward helps little, and both GRPO (action-only) and PPO (action-only) lose accuracy on average. The gain of both learners is mainly due to the posterior reward. With a learner that, like GRPO, weights each sample against its group, the posterior process reward of RLVB outperforms the outcome reward of GRPO (action-only) in all nine settings, by 18.3% on average.

PPO (belief + action) improves over Base on average, but RLVB **Against a judged process reward.** outperforms it in eight of the nine settings, with an average gain of 9.2% over all nine. In the paired test, this gain is significant in seven of these eight settings (*p \<* 0*.*001), but it is not significant on Pro-Worlds with Qwen3.5-4B. In the ninth setting, RoboQuest with Qwen3.5-4B, PPO (belief + action) has higher accuracy than RLVB. On Pro-Worlds with both Qwen3-VL models, PPO (belief + action) is less accurate than Base (w/ belief) with both budgets. The judged reward teaches the agent to wait for sufficient evidence in some

settings, but it does not do so consistently. Tables 56 to 58 show the share of answers that each agent gives before the evidence is sufficient. Against Base (w/ belief), PPO (belief + action) lowers this share by more than 5% in five of the nine settings with the standard budget and in four with 150 moves. These settings are mostly on Qwen3.5-4B or on RoboQuest. RLVB lowers this share by more than 5% in all nine settings with both budgets. PPO (belief + action) needs a value network trained next to the policy and 10,000 to 12,600 calls to an LLM judge in each training run, while RLVB needs neither a value network nor an LLM judge.

RLVB gains when the baseline answers before the evidence is sufficient and an agent **Where RLVB gains.** can still reach that evidence with its own steps. To measure when the evidence is sufficient, we replay every test episode and compute the exact posterior at each turn. The results with 150 moves in table 2 show that RLVB gives the fewest of these premature answers and takes the most steps in all nine settings. We also compare the methods task by task, over the HiddenGames tasks with an answer and the RoboQuest tasks of all three models (section F). In the 15 settings where PPO (belief + action) answers prematurely in at least 70% of its episodes, the gain of RLVB over it is 24.6% on average. In the 17 settings where fewer than 40% of its answers are premature, the gain is 6.0%. On two kinds of tasks, one of the two conditions for a gain does not hold, so RLVB shows little or no gain. Sokoban and FrozenLake have no answer action, so the agent never decides when to answer. On MiniGrid and MineSweeper, no agent reaches sufficient evidence in more than 6.3% of its episodes, so almost every answer on these tasks stays a guess. On MiniGrid with 150 moves on Qwen3.5-4B, RLVB even has lower accuracy than Base (w/ belief), 9.3% against 35.3% (table 16).

RLVB is the best method in all nine columns of table 1. Its average gain over Base (w/ **With 150 moves.** belief) grows from 13.2% with the standard budget to 21.4%, and its average gain over PPO (belief + action) grows from 9.2 to 16.5%. In every setting, the gain of RLVB over each of these two baselines is significant (*p \<* 0*.*005). The baselines still stop after a few steps, and on Pro-Worlds with the two Qwen3-VL models they rarely reach sufficient evidence. RLVB instead takes many more moves (table 2). Section 4.6 shows why it uses these extra moves. RLVB gains the most accuracy from the larger budget on Pro-Worlds (table 1), while the baselines gain little, except PPO (belief + action) on Qwen3.5-4B. On the Tabletop tasks, in contrast, the evidence becomes sufficient within a few steps, so the larger budget changes little for any method.

HiddenGames Pro-Worlds RoboQuest

Behavior Belief Behavior Belief Behavior

Correct*↑*Prem.*↓*Steps Post.*↑*Exact line*↑* Correct*↑*Prem.*↓*Steps Post.*↑*Exact line*↑* Correct*↑*Prem.*↓*Steps Method

**Qwen3.5-4B**

**82.5** Base (w/ belief) 43.7 64.8 16.8 41.6 45.4 26.1 94.7 19.9 27.3 43.5 46.0 6.0 PPO (belief + action) 46.3 59.8 16.3 47.8 – 39.2 76.3 30.2 37.5 – 58.0 26.1 7.7 **50.7** **16.7** **72.6** **68.3** **54.0** **46.0** **55.0** **63.1** **21.6** 51.4 70.7 57.7 9.7 RLVB

**Qwen3-VL-4B** **47.7** **80.2** Base (w/ belief) 27.1 96.8 18.9 21.0 18.3 100.0 9.3 17.0 34.0 61.6 4.2 PPO (belief + action) 27.2 97.6 18.5 21.1 – 14.0 100.0 3.7 14.3 – 39.0 60.1 4.6 **39.9** **38.7** **40.6** **44.6** **57.0** **45.7** **63.9** **17.9** 25.4 28.3 70.3 57.5 15.0 RLVB

**Qwen3-VL-8B** **48.4** **81.4** Base (w/ belief) 27.5 87.4 18.2 21.5 17.7 100.0 10.2 18.2 39.0 55.8 5.3 PPO (belief + action) 31.0 79.8 18.2 27.3 – 14.7 99.7 7.6 15.7 – 51.4 37.8 7.6 **34.7** **44.6** **38.4** **53.1** **48.9** **52.3** **65.5** **16.4** 35.6 24.8 88.1 59.3 18.5 RLVB

**Table 2**

Behavior and belief accuracy. *Correct*: the success rate, as in table 1. *Prem.*: the share of answers given before the evidence is sufficient, that is, while the posterior of the top answer is below 0.95 (on RoboQuest, while a requirement of the task is still unmet). The text also calls them early answers, and tables 56 to 58 list them in the column *Early*. *Steps*: the evidence-gathering actions per episode. *Post.*: the mean exact posterior of the answer the agent gives, so an answer given while two answers are equally possible counts 50%. *Exact line*: the share of turns at which the belief line names exactly the answers still possible, and a line that cannot be read is counted as not exact. PPO (belief + action) writes its beliefs as free text that cannot be read as a set of answers, so it has no *Exact line* value. On HiddenGames, *Prem.*, *Post.* and *Exact line* count the five tasks with an answer, and *Steps* counts all seven tasks. Because the agents reach different states, table 7 compares their belief lines at the same states. Best per model in bold.

### 4.4 Ablation

Table 3 changes one setting of RLVB at a time on **The sample set and the two terms of the reward.** Qwen3-VL-4B-Thinking. Only the training differs between the runs, so in every run the agent writes a belief line before each action and receives this line at the next turn.

Reward Sample

Method Belief Action Set HiddenGames Pro-Worlds RoboQuest

Base (w/ belief) – – – 25.0 19.7 33.7 **36.2** **28.7** **61.2** – Large RLVB Small sample set – Small 35.3 23.9 55.5 With the belief term Small 35.9 21.7 45.8 Belief term only – Small 24.6 14.6 19.7

![Equation 8](assets/lazy-agents-answer-against-their-own-beliefs-reinforcement-learning-with-verifia-25fddea1/eq-08.png)

**Table 3** \[Standard budget\] **The sample set and the two terms of the reward** (Qwen3-VL-4B-Thinking). *Action* and *Belief* : the action and belief terms of equation (5). *Large*: 1,200 histories sampled in each phase with 800 used for training. *Small*: 300 sampled with 200 used. With the belief term only, the action term and the acceptance rule are both off. A dash under Reward denotes a term that is off, and Base (w/ belief) has no training and so no sample set. The numbers are the mean accuracy (%) over three test runs. Best of each column in bold.

A larger sample set helps on the two unseen benchmarks (Pro-Worlds and RoboQuest). When we reduce the sample set to 300 histories and use 200 of them in each phase, accuracy stays about the same on HiddenGames but drops on Pro-Worlds and RoboQuest.

Adding the belief term does not raise accuracy. When we keep the small sample set and add the belief term, accuracy stays about the same on HiddenGames, and drops on Pro-Worlds and RoboQuest. With the belief term, the agent commits earlier. Section P sorts the episodes of all three models into answers before sufficient evidence, answers with sufficient evidence and episodes without an answer. On RoboQuest, these earlier commits lower accuracy, because an answer given with a requirement still unmet is correct in only 5.0 to 5.8% of cases. These early answers replace answers with every requirement met, while the share of episodes without an answer does not change. On Pro-Worlds, the Qwen3-VL agents already answer before sufficient evidence in most plays, so the belief term adds few early answers there.

The gain of RLVB is due to the action term. When we keep the belief term and remove the action term, each turn’s reward scores only its belief line. We also turn off the acceptance rule of section 3.4 because it uses the teacher’s action probability. In this run, accuracy falls to that of Base (w/ belief) on HiddenGames and below it on Pro-Worlds and RoboQuest.

Section M trains RLVB without the belief line, with the standard **Training without the belief line.** budget. On the two Qwen3-VL models, accuracy barely changes on HiddenGames, but it drops on the two unseen benchmarks, on which the agents answer earlier. On Qwen3.5-4B, accuracy drops on HiddenGames and Pro-Worlds, on which more episodes end without an answer, but it rises by 2.3% on RoboQuest. With 150 moves, the agent without the belief line is within 2% of RLVB on HiddenGames and falls below it on the two unseen benchmarks for all three models.

PPO (action-only) and PPO (belief + action) use the same learner and **Adding a process reward.** outcome reward, and only PPO (belief + action) adds the LLM judge’s process reward for the belief at every turn. This process reward raises accuracy in seven of the nine settings in table 1, by 12.3% on average. However, the two runs also differ in turn format, because only PPO (belief + action) states a belief. Between the two Base rows, the belief line alone changes accuracy by 3.9% on average, and in five of the nine settings the gap between the two PPO runs exceeds this change. This larger gap suggests that most of the gain comes from the process reward.

### 4.5 Analysis

Both learners yield large gains, reaching a mean accuracy of 42.7% for RLVB **RLVB (EM) against RLVB**. and 36.6% for RLVB (EM). RLVB (EM) outperforms RLVB in only one of the nine columns of table 1. Besides

the learner, the two rows also differ in their reward, because RLVB (EM) keeps the belief term. To compare the learners with the same reward, table 4 includes rows where the RLVB learner also uses the belief term, as RLVB (EM) does. In those rows, the RLVB learner reaches a mean accuracy of 38.5%, compared to 36.6% for RLVB (EM), so it has the higher mean accuracy with either reward.

On-policy DAgger learns from the same teacher as RLVB and samples **On-policy DAgger against RLVB**. histories the same way, but it fine-tunes on the teacher’s best action and uses no reward (section S). With 150 moves and all three models, On-policy DAgger stays within five points of RLVB on HiddenGames, whose tasks it trained on. On the two unseen benchmarks, however, it falls 15 to 27 points below RLVB. On the Tabletop tasks, it outperforms Base (w/ belief) across all three models and matches RLVB with the two Qwen3-VL models. With these two models, it also outperforms Base (w/ belief) and PPO (belief + action) on Pro-Worlds, but on RoboQuest it outperforms both only with Qwen3-VL-4B. With the two Qwen3-VL models, On-policy DAgger also often gives answers that do not follow its own belief line. Without a reward, learning from the posterior teacher still helps On-policy DAgger. Its gain on the two unseen benchmarks depends on the model. Unlike On-policy DAgger, RLVB uses a reward and trains the entire turn, so the thought and belief line that produce a good action are trained with it (section S).

Accuracy Exact line Answers when the line names one answer

HiddenGames Pro-Worlds

Training HG PW RQ HG PW One left Several left One left Several left

**Qwen3-VL-4B** With the belief term 35.9 21.7 45.8 Without the belief term 35.3 23.9 55.5 36.2 28.7 61.2 RLVB

**Qwen3-VL-8B** With the belief term 27.9 29.9 58.0 31.1 29.9 62.7 RLVB

**Qwen3.5-4B** With the belief term 46.5 32.0 48.7 48.5 32.1 54.0 RLVB

**Table 4** \[Standard budget\] **What the belief term changes.** All numbers are in %. RLVB is trained without the belief term. For Qwen3-VL-4B, the rows with and without the belief term are the runs on the small sample set in table 3. *Accuracy*: the success rate as in table 1, where HG, PW and RQ denote HiddenGames, Pro-Worlds and RoboQuest.

*Exact line*: the share of turns at which the belief line names exactly the answers still allowed by the posterior, and a line that cannot be read counts as not exact, as in table 2. *Answers when the line names one answer*: among the turns at which the belief line names a single answer, the share at which the agent answers, split by whether the posterior allows only one answer (*One left*) or several (*Several left*). On HiddenGames, *Exact line* and *Answers when the line* *names one answer* use the five tasks with an answer.

Figure 3 shows why the outcome reward helps little. The success of GRPO on the **Learning signal.** training batch rises by at most 6.6%. With GRPO, when no episode of a group wins, every episode gets the same reward, and the group gives no learning signal. After 50 updates, 18.8–53.1% of GRPO’s groups give no signal. With the posterior reward, in contrast, about 2% of RLVB’s groups give no signal for the two Qwen3-VL models and 14% for Qwen3.5-4B.

Figure 4 shows how the evidence grows with the number of **How much evidence the agents gather.** steps. On HiddenGames and Pro-Worlds, the figure plots the exact posterior of the correct answer after each step. RoboQuest has no posterior, so on RoboQuest the figure plots the share of episodes where the feedback meets every task requirement. Each curve rises while the agents of that method still take steps and flattens once they stop, so the curves separate where the methods stop. The dash-dot line shows an agent that takes random legal steps. On HiddenGames, RLVB’s curve closely follows this random line. On Pro-Worlds, the curves of all methods overlap over the first steps, because every method takes steps and each of its steps adds about the same evidence. Over these steps, all curves lie above the random line by about the same amount. By move 150, the random line, whose agent never stops, comes within 6 points of RLVB’s curve.

**Qwen3.5-4B**

**Qwen3-VL-4B**

GRPO

60

60

GRPO: 0 of 8 won

40

RLVB

Training update

Training update

**Qwen3-VL-8B**

GRPO

GRPO

GRPO: 0 of 8 won 60

GRPO: 0 of 8 won

RLVB

RLVB

Training update

**Figure 3 Learning signal during training.** Top: success of GRPO on the training batch. Bottom: share of groups that give no learning signal because all their members receive the same reward. For GRPO a group is a set of episodes, and for RLVB it is the set of turns at one history.

RLVB takes more steps than Base (w/ belief) and PPO (belief + action) for all three models on all three benchmarks (table 2), so its evidence keeps growing after the other methods stop. At the end of the episodes, RLVB has more evidence than Base (w/ belief) on all three benchmarks (table 31). On HiddenGames and Pro-Worlds, the posterior of the correct answer reaches 59 to 72% for RLVB, against 19 to 50% for Base (w/ belief) (figure 4).

## HiddenGames Pro-Worlds

Qwen3.5-4B

Qwen3-VL-4B

Qwen3-VL-8B

Qwen3.5-4B

Qwen3-VL-4B

50 100

Steps

Steps

Steps

Steps

Base (w/ belief) PPO (belief + action) RLVB Random steps, no stop

## RoboQuest

Qwen3-VL-8B

Qwen3.5-4B

Qwen3-VL-4B

Qwen3-VL-8B

50 100

50 100

Steps

Steps

Steps

Steps

Steps

**Figure 4 Evidence gathered by the** k**-th step.** Each small panel is one model. HiddenGames and Pro-Worlds: the

For Base (w/ belief), the belief line is already exact on many **The belief line and the belief term.** turns, about half of them on HiddenGames and more than 80% on Pro-Worlds (table 5). Yet the model often commits while the evidence is insufficient and its belief line still names several answers (section 4.6). We test whether rewarding the belief line fixes this early commitment. With the standard budget, table 4 compares

training with and without the belief term of equation (5). For every turn of every test episode, we check the answers that the belief line names against those that the exact posterior still allows.

With the belief term, the agent commits on 84 to 98% of the turns at which its belief line names a single answer, except on Pro-Worlds with Qwen3-VL-8B (55 and 48%). On HiddenGames, for example, Qwen3-VL- 4B commits on almost every turn at which its line names a single answer, although several answers remain possible on about half of these turns. RLVB, which is trained without the belief term, commits on 32% of these turns when several answers remain, against 66% when only one answer remains. For the other two models, this share is also lower when several answers remain, 57 against 84% for Qwen3-VL-8B and 57 against 91% for Qwen3.5-4B (table 4). The belief term also gives more premature answers on HiddenGames (table 56). It does not raise accuracy on any model (table 4).

While RLVB does not use the belief term, its action term still uses the exact belief verified by the simulator.

RLVB changes the decision to commit, and at the same states its belief line less often names a single answer too early, although with 150 moves it is not consistently more exact than that of Base (w/ belief) over all turns (section 4.6 and table 5).

### 4.6 Why RLVB works

**Summary.** RLVB gains because it answers with more evidence. It gets this evidence in three ways. It rarely commits while its own belief line names several answers (RQ3), and its line less often names a single answer before the evidence does (RQ1). After its line names one answer, it also often takes further steps, which on the Tabletop tasks almost always reach sufficient evidence when the line named this answer too early (RQ3). On HiddenGames and Pro-Worlds, when the evidence is insufficient and its belief line still names several answers, it commits on at most 1.0% of turns, in comparison to 3 to 79% for Base (w/ belief). A gate that enforces the first change on Base (w/ belief) recovers only 20 to 53% of RLVB’s gain on the Tabletop tasks and Pro-Worlds, because the gated agent’s line then often names a single answer too early. With 150 moves, it mostly keeps working until its line names one answer, while the baselines still stop after a few steps. On the Tabletop tasks, RLVB also does not wait too long, as it mostly commits on the first turn with sufficient evidence or on the next turn. Training does not make the single-answer lines more often right (RQ1) or the steps more informative (RQ2).

The gain of RLVB may be due to better reading of the evidence (RQ1), to steps that bring more evidence (RQ2), or to acting on what the belief line says (RQ3). These three questions follow the two parts of metacognition, which are monitoring what the agent knows and controlling what it does with this knowledge. RQ1 and RQ2 test the first part, the monitoring of the evidence, while RQ3 tests the second part, whether the agent’s decisions follow this monitoring. To answer these questions, we use the exact posterior, which measures at every turn how strongly the evidence gathered so far settles the answer.

In this section, Base (w/ belief), PPO (belief + action), and RLVB are tested with 150 moves and three seeds. Base is the base model without a belief line, while Base (w/ belief) is the same model with a belief line. Here, HiddenGames means its five tasks with an answer, and RoboQuest means its eight tasks with countable requirements. The accuracies therefore differ from those in table 1. We call each evidence-gathering action a *step*. We call the evidence *sufficient* when the top answer’s exact posterior is at least 0.95. We define the *evidence at the answer* as the top answer’s posterior on the turn when the agent commits. Since RoboQuest has no posterior, the evidence at the answer there is the share of requirements met on that turn, and the evidence is sufficient once all of the task’s evidence requirements are met. A belief line is *exact* when it names exactly the answers still possible. On RoboQuest, a line counts as exact if it keeps the true answer and names a single answer if and only if every requirement is met (table 5). Section K gives details of these measures and further tests.

Figure 5 groups each method’s episodes by the evidence at the answer. **The evidence at the answer.** HiddenGames and Pro-Worlds use four levels because the posterior takes only a few values there, while RoboQuest uses six levels. Across all methods, answers with sufficient evidence are correct in 65 to 92% of cases, compared to 2 to 13% at the lowest level. Base (w/ belief) gives most of its answers at low evidence

levels, while RLVB commits at much higher evidence levels, where every method is often correct. Across the three benchmarks, RLVB answers with sufficient evidence in 49 to 79% of episodes, more often than Base (w/ belief) and PPO (belief + action). Its mean evidence at the answer is higher than that of Base (w/ belief) on every benchmark. On HiddenGames and Pro-Worlds, this mean is higher for every individual model, as the column *Top post.* of tables 56 and 57 shows.

## (a) HiddenGames

## (b) Pro-Worlds

*mean evidence at the answer*

*mean evidence at the answer*

**Base (w/ belief): 35**

**Base (w/ belief): 24**

**PPO: 39**

**PPO: 28**

**RLVB: 76 (+41 over Base (w/ belief))**

**RLVB: 69 (+45 over Base (w/ belief))**

Base (w/ belief) PPO (belief + action) RLVB correct answers wrong answers

40

no answer

0-20 20-40 50 sufficient

no answer

0-20 20-40 50 sufficient

Evidence at the answer (posterior of the top answer, %)

Evidence at the answer (posterior of the top answer, %)

**(d) Gain of RLVB over Base (w/ belief)**

**(e) Gain of RLVB over Base (w/ belief)**

26.6

20.7

Base (w/ belief)

+21.5

more evidence

-8.6

same evidence

39.5

RLVB

Accuracy (%)

## (c) RoboQuest

*mean evidence at the answer*

**Base (w/ belief): 59**

**PPO: 68**

**RLVB: 88 (+29 over Base (w/ belief))**

no answer

0-20 20-40 40-60 60-80 80-95sufficient

Evidence at the answer (requirements met, %)

**(f) Gain of RLVB over Base (w/ belief)**

42.8

+34.8

+28.0

-5.0

+2.0

50.6

72.8

Accuracy (%)

Accuracy (%)

**Figure 5** **The evidence at the answer.** We group each method’s episodes by the evidence at the answer. This evidence is the exact posterior of the top answer, or the share of requirements met on RoboQuest. (a) to (c) show the share of episodes answered at each level. The solid part of each bar marks correct answers. The green shaded area shows sufficient evidence. The numbers above it give the share of episodes that Base (w/ belief) and RLVB answer with sufficient evidence. The upper left corner reports the mean evidence at the answer. (d) to (f) show RLVB’s gain over Base (w/ belief), split by equation (11). Grey bars denote the accuracy of Base (w/ belief), and blue bars denote

A method can improve its accuracy in two ways. First, it can answer at **Where the gain comes from.** higher levels of evidence by taking more steps before it commits. Second, it can answer more accurately at the same level of evidence, for example by reading its observations better. To measure both effects, we write a method’s accuracy as a sum over evidence levels *e* and count episodes with no answer as wrong. Each term multiplies the share of episodes answered at that level, *f*(*e*), by the accuracy of the answers at that level, *a*(*e*). The gain of a method *M* over a baseline *B* then splits exactly into two parts,

X Acc*M −*Acc*B* =

   *fM*(*e*) *−fB*(*e*) ̄*a*(*e*)

| {z }

  ̄*f*(*e*)   *aM*(*e*) *−aB*(*e*)

X +

(11) *,*

| {z }

where  ̄*a*(*e*) is the mean accuracy and  ̄*f*(*e*) the mean share of episodes of the two methods at level *e*. Figure 5(d) to figure 5(f) show these two parts for RLVB. Across the three benchmarks, more evidence adds +21*.*5 to +34*.*8%, while the same-evidence part ranges from *−*8*.*6 to +2*.*0%. RLVB is more accurate because more of its answers come at high evidence levels. To test whether answers with sufficient evidence are correct more often only because they come from easier games, table 29 compares answers within the same test game. There, answers with sufficient evidence are also correct much more often than other answers. Across the three

benchmarks, RLVB gives a correct answer with sufficient evidence in more episodes than Base (w/ belief), as the same table shows. Pooled over the three models, however, RLVB’s answers at the same level of evidence are less accurate than those of Base (w/ belief) in HiddenGames and on Pro-Worlds, and only slightly more accurate on RoboQuest. Table 28 reports both parts for each model and for PPO (belief + action). The same-evidence part is negative in HiddenGames, but at the same level of evidence the two agents answer in different games and at different states. At the states that both agents reach, their single-answer lines are right about as often (table 7), so the negative same-evidence part does not show that RLVB reads its evidence worse.

We measure what the agent reads from its evidence **RQ1:** **Does RLVB read its evidence better?** through its belief line. RLVB’s update also trains this line (section 3.3), although the reward scores only the action. Over all turns, however, RLVB’s belief line is not consistently more accurate than that of Base (w/ belief), as the share of turns with an exact line in table 5 shows. In HiddenGames, RLVB’s belief line is exact more often on Qwen3.5-4B (68.3% against 45.4%) but less often on the two Qwen3-VL models. When we look only at the Tabletop tasks of HiddenGames (table 39), it is exact less often on all three models, as on Pro-Worlds. On RoboQuest, it is exact more often on all three models.

HiddenGames Pro-Worlds RoboQuest

Model Base Base Base RLVB RLVB RLVB

Qwen3.5-4B 45.4 68.3 82.5 57.7 84.3 86.4 Qwen3-VL-4B 47.7 28.3 80.2 57.5 70.5 75.9 Qwen3-VL-8B 48.4 24.8 81.4 59.3 74.2 85.0

**Table 5 Belief accuracy over all turns.** We report the share of turns (%) where the belief line is exact. A belief line is exact if it is identical to the answers still possible under the exact posterior. We count an unreadable line as not exact. Since RoboQuest has no posterior, a line there is exact if it keeps the true answer and names a single answer if and only if every requirement is met. Language-model readers judge the RoboQuest lines on every turn of the 366 instances that at least one agent solves, as described in section K. Base denotes Base (w/ belief). Table 7 compares the belief lines at the same states. Table 39 shows the results on the task groups of HiddenGames.

Base (w/ belief) RLVB Q3.5-4B Q3-VL-4B Q3-VL-8B

## (a) Evidence leaves several answers

4+ Steps before the belief line

## (b) Evidence identifies the answer

4+ Steps before the belief line

**Figure 6 The belief line after the same number of steps** on the Tabletop tasks. (a) On turns where the evidence

In contrast, on states that both agents reach while several answers remain, RLVB’s belief line names a single answer less often than Base (w/ belief) in all nine settings of table 6, significantly in eight. It is also exact more often in seven settings. The two exceptions are the Tabletop tasks and Pro-Worlds, both on Qwen3.5-4B. Figure 6(a) shows the same pattern after every number of steps on the Tabletop tasks.

Exact line (%) Single answer (%)

Tasks Model Base Base RLVB RLVB

Tabletop Qwen3.5-4B 77.2 69.9 13.8 2.2 Qwen3-VL-4B 47.6 90.1 30.2 3.2 Qwen3-VL-8B 51.1 80.5 41.4 15.6

MiniGrid, MineSweeper Qwen3.5-4B 31.1 59.2 32.7 7.4 Qwen3-VL-4B 33.9 36.1 19.1 11.0 Qwen3-VL-8B 50.1 56.7 26.8 15.1

Pro-Worlds Qwen3.5-4B 72.7 68.8 7.3 1.6 Qwen3-VL-4B 70.9 73.0 2.5 2.3 Qwen3-VL-8B 71.1 77.7 2.9 0.8

**Table 6 Belief accuracy at the same states, before the evidence identifies the answer.** We compare the two agents on states that both of them reach. A state is defined by the game together with the number of answers still possible, with every state weighted equally. *Exact line*: the share of belief lines that name all answers still possible and no others. *Single answer*: share of belief lines that name a single answer. Unreadable lines are excluded. Base denotes Base (w/ belief). Table 36 reports the 95% intervals.

Over all turns, naming a single answer less often at these states does not raise the share of exact belief lines because RLVB spends many turns at later states, which Base (w/ belief) rarely reaches. The belief line of RLVB also names several answers more often after the evidence has become sufficient, as table 39 shows. RLVB’s single-answer lines are often wrong (table 10). On the Tabletop tasks, they are also right less often than those of Base (w/ belief) after the same number of steps (figure 6(b)). When RLVB gives a wrong answer with sufficient evidence on the Tabletop tasks, its belief line usually excludes the true answer, as table 40 shows. Because the comparisons over all turns and over answers with sufficient evidence pool different games and states, table 7 compares the two agents at the same states.

Sufficient evidence (%) All turns (%) Same states (%)

Reached Right Exact line Single right Exact line

Benchmark Model Base Base Base Base Base RLVB RLVB RLVB RLVB RLVB

HiddenGames Qwen3.5-4B 34.0 57.4 91.0 83.0 45.4 68.3 95.0 90.5 65.6 64.2 Qwen3-VL-4B 3.0 56.3 77.8 54.0 47.7 28.3 – – 46.3 71.5 Qwen3-VL-8B 12.2 46.6 79.2 54.8 48.4 24.8 77.9 76.7 52.2 71.5

Pro-Worlds Qwen3.5-4B 5.3 52.2 87.5 74.5 82.5 57.7 86.3 89.6 73.2 68.4 Qwen3-VL-4B 0.0 43.1 – 75.5 80.2 57.5 – – 70.9 73.0 Qwen3-VL-8B 0.0 50.6 – 78.0 81.4 59.3 – – 71.1 77.7

**Table 7 Answers and belief lines at the same evidence.** *Reached*: share of episodes in which the evidence becomes

**Does training make the agent read worse?** Base (w/ belief) reaches sufficient evidence in at most 34% of HiddenGames episodes and at most 5.3% of Pro-Worlds episodes, against 43 to 57% for RLVB. RLVB plays on into later states, which Base (w/ belief) rarely reaches. Because the two agents read at different states, we compare them in table 7 at the same states, defined by the same test game with the same evidence. There, RLVB’s single-answer lines are right about as often as those of Base (w/ belief). Its belief line is exact more often on the Qwen3-VL models and slightly less often on Qwen3.5-4B. Most of RLVB’s wrong single-answer lines come at states that Base (w/ belief) never reaches, especially on Blocks and Lamps, so Base (w/ belief) has no belief line to compare them with. So the data do not show that RLVB reads its evidence worse.

**Answer to RQ1.** Not consistently. At the same states, RLVB’s belief line less often names a single answer too early. Its single-answer lines there are right about as often as those of Base (w/ belief). So the line of RLVB is more cautious, but not more accurate. This caution is part of the gain, as the gate test in RQ3 shows. The comparisons over all turns and over answers with sufficient evidence mix different states because RLVB reaches later states that Base (w/ belief) rarely reaches.

If RLVB had learned to anticipate upcoming **RQ2: Does RLVB judge what further steps can bring?** evidence, it would choose steps that add more evidence than the steps of Base (w/ belief). It would also recognize when its own steps stop adding evidence. We measure a step’s value by how much it raises the correct answer’s exact posterior, or by how much it raises the share of requirements met on RoboQuest. By this measure, RLVB’s steps add about as much evidence as steps from Base (w/ belief). The first step of each agent adds about the same evidence on every benchmark when the agents start from states that Base (w/ belief), PPO (belief + action), and RLVB all reach (section K). At states reached by both Base (w/ belief) and RLVB, the two agents’ actions add evidence about equally often, as table 8 shows. When we follow every episode from the start of its test game, later steps on the Tabletop tasks, Pro-Worlds and RoboQuest also have similar value in every step window, as figure 7 shows. In MiniGrid and MineSweeper, in contrast, RLVB’s steps add less evidence in every window when each episode is followed from the start (table 46). Its first step raises the posterior by 0.11%, against 0.93% for Base (w/ belief).

## (a) Value of a step: Tabletop

## (b) Value of a step: Pro-Worlds

*rise of the posterior of the correct answer*

*rise of the posterior of the correct answer*

45

4.5

3.0

1.5

0.0

## (c) Value of a step: RoboQuest

*rise of the share of requirements met*

Base (w/ belief) PPO (belief + action) RLVB a random step posterior teacher (average)

**Figure 7 The value of a step** when every episode is followed from the start of its test game, with steps grouped into

We also test whether training changes which action the agent chooses. With the standard budget, RLVB

chooses an action ranked best by the posterior teacher slightly more often than Base (w/ belief), in 40

RoboQuest Tabletop Pro-Worlds

Useful (%) Commits (%) Evidence (bits) Commits (%) Useful (%) Commits (%)

Model Base Base Base Base Base Base RLVB RLVB RLVB RLVB RLVB RLVB

Qwen3.5-4B 1.26 1.27 Qwen3-VL-4B 1.10 1.11 Qwen3-VL-8B 1.22 1.22

**Table 8** **Base (w/ belief) and RLVB at the same states.** A state is the task and the number of answers still possible (on RoboQuest, the number of requirements met). On Pro-Worlds, the games are pooled. We compare the states that each agent reaches at least five times, weighted by how often they are reached. *Useful*: share of actions that add evidence. *Evidence*: information that one action adds about the answer, in bits. *Commits*: share of states with insufficient evidence at which the agent commits to an answer. Base denotes Base (w/ belief).

against 37% of the states of MiniGrid, MineSweeper, FrozenLake and Sokoban, and 44 against 40% of Pro- Worlds states. However, a random action is also more often a best action at the Pro-Worlds states that RLVB

reaches than at those of Base (w/ belief) (36 against 32%). As a result, both shares exceed the share of a random action by the same 8%. We then start both agents from the same state with an exact belief line. From there, a step from RLVB raises the correct answer’s posterior about as much as a step from Base (w/ belief) on the Tabletop tasks and on Pro-Worlds, and neither difference is significant. We also score each step by how many steps the posterior teacher still needs when it plays to the end after that step. By this score, the two agents are again alike, except in MiniGrid and MineSweeper, where a step from RLVB leaves the teacher with more remaining steps, as section K shows.

In MineSweeper, RLVB keeps working after its own steps stop adding evidence. The posterior teacher reaches sufficient evidence in most MineSweeper scenes (table 43), but RLVB rarely reaches it with its own steps. As a result, RLVB still ends 41 to 87% of its MineSweeper episodes without an answer, as section N shows. With the standard budget, about half of the MineSweeper episodes that RLVB ends without an answer on Qwen3-VL-4B add no evidence in their last ten turns, as table 48 shows.

There are three reasons why the steps do not improve. First, on the **Why the steps do not improve.** Tabletop tasks, where RLVB gains the most, the choice of step does not matter because every step that tests a new object splits the possible answers in the same way (section D). Second, on MiniGrid and MineSweeper, the reward hardly separates a step without evidence from the best step. After a step without evidence, the teacher can still follow its best plan one turn later, so this step scores lower than the best step only by the time discount of one move, which is *−*log *c*(1)*/τ* in nats. This discount is 0.2 nats in MiniGrid and 0.5 nats in MineSweeper. In contrast, an early answer scores several nats lower, for example *−*7*.*42 in figure 1, so the reward mostly teaches the agent when to answer. Third, Pro-Worlds and RoboQuest never appear in training, so better steps on those tasks would have to carry over from the training tasks.

**Answer to RQ2.** No. On most tasks, RLVB’s steps add about as much evidence as the steps of Base (w/ belief), but on MiniGrid and MineSweeper they add less. One reason is the reward, which on these two tasks hardly separates a step without evidence from the best step. In contrast, an early answer has a much lower reward than a step without evidence. In MineSweeper, RLVB also does not notice when its own steps stop adding evidence.

Base (w/ belief) often acts against its own belief line across **RQ3: Does RLVB act on its belief line?** the benchmarks. As shown in figure 8(a), it often commits when this line names several answers, while RLVB commits less often on such turns. Figure 8(b) shows that when Base (w/ belief) commits, its belief line still names several answers more often than that of RLVB on nearly all tasks. On Pro-Worlds, most of the answers that RLVB gives while its line names several answers come after all moves are used, when the agent can only answer. On turns where the belief line names several answers and the evidence is insufficient, RLVB commits on no more than 1.0% of turns, against 2.9 to 78.8% for Base (w/ belief). The difference is significant in all nine settings of table 34. At the same states with insufficient evidence on the Tabletop tasks and RoboQuest,

Base (w/ belief) commits more often than RLVB, as table 8 shows. As a result, on the Tabletop tasks, RLVB takes about as many steps as the posterior teacher, while Base (w/ belief) takes fewer (table 12).

**(a) Turns at which the belief line names several answers: share at which the agent commits**

## Tabletop

## MiniGrid + MineSweeper

0.6

0.0

Qwen3.5

Qwen3-VL

Qwen3-VL

Qwen3.5

Qwen3-VL

4B

4B

8B

4B

4B

**(b) Answers: what the belief line says when the agent answers**

Line names the answer given Line names another answer

Line still names several answers Line still names several answers, all 150 moves used

Qwen3.5-4B  Base

Qwen3.5-4B  RLVB

Qwen3-VL-4B  Base

Qwen3-VL-4B  RLVB

Qwen3-VL-8B  Base

Qwen3-VL-8B  RLVB

Answers (%)

Answers (%)

Base (w/ belief) RLVB

## Pro-Worlds

## RoboQuest

0.9 0.7

0.2

0.2

0.1

0.1

Qwen3-VL

Qwen3.5

Qwen3-VL

Qwen3-VL

Qwen3.5

Qwen3-VL

Qwen3-VL

8B

4B

4B

8B

4B

4B

8B

Line cannot be read

Answers (%)

Answers (%)

**Figure 8 Acting on the belief line.** (a) How often the agent commits when its belief line names several answers, at any level of evidence. (b) What the belief line names when the agent commits, either the given answer, another answer, or several answers. In (b), the light gray parts of the bars mark lines that cannot be read. On Pro-Worlds, the striped parts of the bars mark answers given after all moves are used, when the agent can only answer. On RoboQuest, language-model readers judge every line against the trace of an episode that solved the same instance. Base denotes Base (w/ belief). Results are pooled across the three test seeds.

When Base (w/ belief) or RLVB commits after a single-answer line, it nearly always gives the answer that this line names (figure 8). Each agent does so in at least 95% of these commits for each model on the Tabletop tasks, on MiniGrid and MineSweeper and on Pro-Worlds, and in at least 96% on RoboQuest. Because RLVB rarely commits while the evidence is insufficient and its belief line names several answers, its answers come with a single-answer belief line far more often than those of Base (w/ belief). Table 10 shows this for the Tabletop tasks, Pro-Worlds and RoboQuest.

An early commit is a commit made while the evidence is insufficient. RLVB makes far fewer early commits than Base (w/ belief). Two changes can cause this drop in early commits. First, the belief line can less often name a single answer while the evidence is insufficient. Second, the agent can commit less often after the same kind of line. The rate of early commits is the sum, over the kinds of line, of the share of turns with that kind of line times the commit rate after it. To separate the two changes, we combine one agent’s share of turns with a single-answer line (table 39) and the other agent’s commit rate after each kind of line (table 34). We average the result over both ways of pairing the two agents. The second change, acting on the belief line, accounts for 52 to 85% of the drop in early commits on the Tabletop tasks and all of it on Pro-Worlds. The first change accounts for the rest.

We test how much of the gain comes from acting on the belief line **Enforcing the belief line with a gate.** by adding to Base (w/ belief) a gate in the harness. The gate reads the agent’s own belief line and holds every answer while this line names several answers, unless no move is left (section R). It never sees the posterior or the true answer. On RoboQuest, the model reads its own line for the gate in a separate call. As table 9 shows, the gate raises the accuracy of Base (w/ belief) on all three benchmarks. On the Tabletop tasks and

Pro-Worlds, it removes almost all answers given while the line names several answers, but it recovers only 20 to 53% of RLVB’s gain. After a held answer, the line of the gated agent often names a single answer before the evidence is sufficient, and the agent then commits on this line. At the same states, the line of RLVB does so less often (RQ1). With the gate, the accuracy of RLVB changes by less than two points on the Tabletop tasks and Pro-Worlds, because it rarely answers while its line names several answers. On RoboQuest, the reader calls most lines open, even lines that name one complete answer, so the gate holds an answer in 71 to 89% of the games of every gated agent. There, the gate works as a forced further check rather than as a test of acting on the line. Because the missing evidence is often a few steps away, this check recovers most of RLVB’s gain, and all of it on Qwen3.5-4B. It also raises the accuracy of RLVB by 9.5% on Qwen3-VL-8B, by 10.2% on Qwen3-VL-4B and by 16.6% on Qwen3.5-4B, mostly by turning its early answers into answers with every requirement met.

Tabletop tasks Pro-Worlds RoboQuest

Model Agent Acc. Suff. Early (sev.) Early (one) Acc. Suff. Early (sev.) Early (one) Acc.

Qwen3.5-4B Base (w/ belief) 56.2 56.4 14.1 28.6 26.1 5.3 58.3 36.0 43.5 Base (w/ belief) + gate 61.8 66.8 0.0 32.2 33.9 16.4 0.0 82.8 64.9 79.3 94.6 2.0 3.1 54.0 52.2 3.9 40.7 63.1 RLVB RLVB + gate 81.2 96.4 0.0 3.2 53.9 52.6 2.9 41.1 79.7

Qwen3-VL-4B Base (w/ belief) 19.8 5.0 58.6 33.4 18.3 0.0 94.1 5.9 34.0 Base (w/ belief) + gate 33.1 38.8 0.0 58.1 32.1 10.9 1.4 87.7 57.9 48.2 89.6 2.3 8.1 44.6 43.0 12.0 44.9 63.9 RLVB RLVB + gate 49.1 90.7 0.0 9.2 44.8 43.0 10.7 46.2 74.1

Qwen3-VL-8B Base (w/ belief) 22.3 20.3 21.4 57.8 17.7 0.0 90.0 9.9 39.0 Base (w/ belief) + gate 26.2 31.6 0.0 67.2 32.4 13.8 0.1 85.9 57.4 42.0 77.0 0.2 22.8 53.1 50.6 17.2 31.2 65.5 RLVB RLVB + gate 42.2 77.1 0.0 22.9 53.1 50.6 16.9 31.4 75.1

**Table 9 A belief gate in the harness, with 150 moves.** The gate holds every answer while the agent’s own belief line names several answers, unless no move is left. On RoboQuest, the model reads its own line for the gate in a separate call and calls most lines open, so the gate holds most answers there. *Acc.*: accuracy (%). *Suff.*: share of episodes answered with sufficient evidence (%). *Early (sev.)* and *Early (one)*: share of episodes answered before the evidence is sufficient while the belief line names several answers or one answer (%). Answers at the move limit, which the gate lets through, count in *Early (sev.)*. Values are means over three test seeds. On Qwen3-VL-4B, Base (w/ belief) + gate is a new test (table 59). In the other gated rows, the gate is put on the logged test, so every episode is the same as without the gate up to the answer that the gate holds (section R).

Answers with a single-answer line (%)

Sufficient Tasks Base All RLVB evidence

Tabletop 62.9 83.5 53.7 62.1 MiniGrid, MineSweeper 39.9 70.9 31.0 90.3 Pro-Worlds 18.9 86.6 54.9 77.3 RoboQuest 72.7 88.0 88.8 98.6

RLVB: single answer correct (%)

**Table 10 Belief lines when the agent answers.** For every episode that ends with an answer, we read the belief line

Figure 9 compares RLVB’s accuracy with the accuracy it would reach if it answered at its first single-answer line instead of working further. This further work pays off on the Tabletop tasks and Pro-Worlds, by 1.8 to 7.0%, but on MiniGrid and MineSweeper the Qwen3-VL models are comparably accurate with and without it. On these two tasks, Qwen3.5-4B would gain by answering at its first single-answer line because it often gives no answer. On the Tabletop tasks and Pro-Worlds, where the further work pays off, the answer that

Base (w/ belief) RLVB if it had committed at its first single-answer line RLVB

## Tabletop

## MiniGrid + MineSweeper

46 48

40 42

19 19

Qwen3.5

Qwen3 VL-4B

Qwen3 VL-8B

Qwen3.5

4B

4B

**After RLVB keeps working at its first single-answer line**

Qwen3.5-4B

Qwen3-VL-4B

Qwen3-VL-8B

RLVB episodes (%)

RLVB episodes (%)

Same answer later Changes answer: wrong to right

Changes answer: right to wrong Changes answer: both wrong

## Pro-Worlds

49 53

40 45

18 20 22

16 15 15

Qwen3 VL-4B

Qwen3 VL-8B

Qwen3.5

Qwen3 VL-4B

Qwen3 VL-8B

4B

RLVB episodes (%)

Never answers (named answer was right) Never answers (named answer was wrong)

**Figure 9 Committing at the first single-answer line.** For each episode of RLVB, we take the first turn on which its belief line names a single answer and ask what would happen if RLVB answered with this answer there. The upper row shows the accuracy of Base (w/ belief), of RLVB, and of RLVB if it had answered there. The lower row shows what follows in the episodes where RLVB does not answer there and keeps working, as a share of its episodes. Results are pooled across the three test seeds.

RLVB gives later is usually the one that its first single-answer line names. When it gives a different answer, it changes a wrong answer to a right one more often than the reverse.

RLVB’s extra step after its first single-answer line usually checks the named answer. However, this check rarely corrects a wrong line, because the next line usually names the same wrong answer, as section K shows. RLVB also does not make this check more often when the evidence is insufficient. Pooled over the three models on the Tabletop tasks, it commits more often on single-answer turns with insufficient evidence (75.9%) than on those with sufficient evidence (69.6%). Still, these further steps bring evidence. When RLVB keeps working after a line that names one answer before the evidence is sufficient, it reaches sufficient evidence before its answer in almost all such episodes on the Tabletop tasks and in 21 to 37% on Pro-Worlds, where its steps add less evidence (table 33). Base (w/ belief) commits on such a line at once in 71 to 100% of these episodes. Because RLVB gives the answer its line names, errors in the line become wrong answers, which produces the negative same-evidence part of equation (11) in HiddenGames.

A likely reason why RLVB acts on its belief line is the reward, which never reads the belief line and scores every action against the exact posterior. A commit gets a low reward while the evidence leaves several answers open, even when the guess is correct, whereas an outcome reward gives a lucky guess the full reward. At these states, the belief line usually names several answers. Since the update trains the line together with the action (section 3.3), the agent learns to keep working when its line names several answers. Once the evidence identifies the answer, one more step gets the lowest score of the action term, as section 3.3 shows. However, on the Tabletop tasks, RLVB still keeps working on most of the turns where the evidence identifies the answer but its line names several answers (table 34). Table 42 shows the same with the standard budget. In this

case, RLVB follows its belief line against the reward. Adding a reward that reads the belief line itself does not raise accuracy, as table 4 shows.

On Qwen3-VL-4B, we also train an on-policy variant of RLVB, which samples a small set of new games before every update (section L). The on-policy variant of RLVB doubts its belief line more and keeps exploring, as section K shows. For example, on Qwen3-VL-4B with the standard budget, it commits on only 9% of the Tabletop turns with sufficient evidence where its line still names several answers, against 37% for RLVB. Here, a turn with an action that the game rejects counts as a turn without a commit. The on-policy variant also ends many more HiddenGames episodes without an answer, as table 32 shows. The on-policy variant is less accurate than RLVB on all three benchmarks, as section L shows.

The link between the belief line and the action also decides how the agent uses a **The larger budget.** larger budget. On Pro-Worlds, when given 150 moves instead of 35, RLVB takes many more moves and reaches sufficient evidence in many more plays (table 50). It keeps working until its belief line names one answer, which is the case in 86.6% of its Pro-Worlds answers (table 10). In contrast, on the two Qwen3-VL models, Base (w/ belief) gives most Pro-Worlds answers while its belief line still names several answers, as with 35 moves. For every agent, the answer is correct in 74 to 88% of the plays that reach sufficient evidence, against 14 to 34% in other plays, so accuracy follows the share of plays that reach sufficient evidence. The mean top posterior at RLVB’s answers rises with the larger budget, while the baselines answer at a lower top posterior with either budget. Section Q gives these measures for every agent.

PPO (belief + action) also writes beliefs that leave the answer **Open beliefs with a judged reward.** open. It marks each claim with a certainty word, such as confirmed, probable or ruled out, while RLVB lists the answers it still allows. We count a claim marked possible, probable or likely as open, as we do a line of RLVB with several answers. We read every belief as settling one answer, leaving several answers open, or saying nothing about the answer, as section O describes. Table 11 shows that both agents keep their beliefs open on most turns. On the turns with several answers open, PPO (belief + action) answers on 1.5–83% and RLVB on 0.1–8.7%. The judge of PPO (belief + action) does not score whether the action follows the belief. The reward of RLVB does not score this either, but it gives a commit a low reward while the evidence leaves several answers open (section 3.3).

PPO (belief + action) RLVB

Answers Answers Tasks Model Open Open

Tabletop Qwen3.5-4B 69.7 8.3 79.3 8.7 Qwen3-VL-4B 88.3 82.5 81.4 2.9 Qwen3-VL-8B 65.0 30.7 77.1 0.3

Pro-Worlds Qwen3.5-4B 85.3 1.5 95.9 0.1 Qwen3-VL-4B 87.0 20.7 95.7 0.2 Qwen3-VL-8B 80.3 12.7 96.5 0.2

RoboQuest Qwen3.5-4B 81.4 2.8 71.7 1.8 Qwen3-VL-4B 72.2 10.8 78.6 1.7 Qwen3-VL-8B 63.5 5.9 74.5 0.9

**Table 11** **Open beliefs.** All numbers are in %. *Open*: share of turns whose belief leaves several answers open.

*Answers when open*: share of these turns on which the agent answers. A language model reads the beliefs of PPO (belief + action) and all RoboQuest lines, while we read all other belief lines exactly, since they name answers from a fixed set. Table 54 gives the other baseline and further measures.

**Answer to RQ3.** Yes. Base (w/ belief) often commits while its own belief line still names several answers, and RLVB rarely does. This difference accounts for most of the drop in early commits from Base (w/ belief) to RLVB on the Tabletop tasks and all of it on Pro-Worlds. This difference accounts for only part of the accuracy gain, as a gate that enforces it on Base (w/ belief) recovers 20 to 53% of the gain on the Tabletop tasks and Pro-Worlds. The gated agent stays below RLVB because its line often names a single answer too early, which the line of RLVB does less often (RQ1). After its line names one answer, RLVB also often takes further steps, which on the Tabletop tasks almost always reach sufficient evidence when the line named this answer too early. Together, these changes make RLVB use the extra moves of the larger budget. In contrast, the baselines use few of these moves on Pro-Worlds (table 50).

An agent that rarely commits early could keep working after it has sufficient **Does RLVB stop on time?** evidence. We test this on the Tabletop tasks, where the evidence becomes sufficient after a few steps and the posterior teacher takes 2.5 steps on average. Table 12 groups the episodes by when the agent commits compared to the first turn with sufficient evidence. RLVB commits with sufficient evidence in most episodes, while Base (w/ belief) and PPO (belief + action) more often commit before the evidence is sufficient. Most of RLVB’s commits come on the first turn with sufficient evidence or on the next turn, while fewer come two or more turns later. In these late episodes on the two Qwen3-VL models, most turns after the first turn with sufficient evidence are actions that the game rejects, such as repeating a push in Blocks (section N). However, RLVB still answers in every episode, as table 12 shows.

Model Agent Early On time +1 +2 or more No answer Steps

Qwen3.5-4B Base 43.6 52.6 3.1 0.8 0.0 1.8 PPO 39.1 56.4 3.6 0.9 0.0 1.8 5.4 49.1 23.1 22.3 0.0 3.0 RLVB

Qwen3-VL-4B Base 95.0 5.0 0.0 0.0 0.0 0.2 PPO 96.3 3.7 0.0 0.0 0.0 0.2 10.4 43.7 18.2 27.7 0.0 3.0 RLVB

Qwen3-VL-8B Base 79.7 18.6 1.4 0.3 0.0 0.6 PPO 68.1 30.4 1.1 0.3 0.0 0.9 23.0 38.2 13.7 25.1 0.0 2.7 RLVB

**Table 12 Stopping on time.** Tabletop episodes are grouped by when the agent commits compared to the first turn with sufficient evidence. All columns except *Steps* give the share of episodes in %. *Early*: the agent commits before

On Tabletop turns with sufficient evidence, RLVB commits on 66.5 to 76.4% of the turns where its belief line names one answer. When its line still names several answers, it commits on 0.5 to 26.5% of such turns. The action term gives every step on turns with sufficient evidence its lowest score, so the extra check after a single-answer line and the further work after a line with several answers get the same score. In 69% of the episodes in which RLVB commits later than the first turn with sufficient evidence, its belief line on that first turn still names several answers. In the other episodes, the line names one answer, and the agent makes the extra check after a single-answer line before it commits, as in RQ3. In both cases, the time at which RLVB stops follows its belief line. The belief line also guides which answer RLVB gives, as figure 8 shows. When RLVB commits with sufficient evidence, its answer is right in 53.8 to 83.4% of episodes. When this answer is wrong, RLVB’s belief line excludes the true answer in most cases (RQ1, table 40).

**Stopping when the evidence is sufficient.** An agent could also gather more evidence by always taking a fixed number of steps before answering. However, tasks vary widely in how many steps they require. For instance, the posterior teacher needs about two steps on Tabletop blocks and about 19 moves on Rocket in Pro-Worlds (table 25). With a fixed count high enough for Rocket, the agent keeps acting on Tabletop blocks for many steps after the answer is known, each of which costs a turn of reasoning and an action in the environment. An agent that finds the evidence early would also have to wait until reaching that count. In contrast, the action term of RLVB assigns its lowest score to every step after the evidence identifies the answer (section 3.3). In line with this score, RLVB stops soon after the evidence becomes sufficient, answering a median of two to five moves after this point on Pro-Worlds (table 30).

Our harness does not accept an episode’s first answer and **Can the harness replace the training?** instead asks the agent once to check whether its evidence identifies the answer. The agent can then repeat its answer, change it, or keep working. With the standard budget and on all tasks of table 1, this check raises the accuracy of Base, which writes no belief line, by 6.6 to 10.4% on RoboQuest. On HiddenGames and Pro-Worlds, however, it changes accuracy by at most 1.5%, as table 47 shows. On the Tabletop tasks, for example, Base rarely keeps working after the check and mostly repeats its answer (section K). Base (w/ belief) does write a belief line, but on these tasks, when it commits early, this line often already names a single answer, as table 40 shows with 150 moves. Because the harness does not read the observations, it cannot tell the agent when its evidence is sufficient. The belief gate of RQ3 reads the agent’s own line, but it stays below RLVB on the Tabletop tasks and Pro-Worlds for every model (table 9). Unlike the harness, RLVB writes its belief line from its own observations. Most of its commits follow this line. On these benchmarks, a check in the harness therefore cannot replace an agent whose line less often names a single answer too early and that acts on this line.

## 5 Limitations

Training does not consistently improve how the agent reads its observations **Limits to the gain of RLVB**. (RQ1) or, on most tasks, how much evidence its steps add (RQ2). The gain of RLVB has two limits.

First, the agent must read its evidence correctly. When it misreads an observation, its belief line names a wrong answer, and the agent acts on it. When the line names this answer before the evidence is sufficient, the agent also commits early, as in most of RLVB’s early answers on Pro-Worlds (table 9). Such wrong answers given with sufficient evidence make up 12.5 to 19.0% of RLVB’s episodes, against 3.1 to 6.1% for Base (w/ belief), mostly in the Tabletop tasks and on RoboQuest (tables 40 and 41). Most of this rise follows from reaching sufficient evidence more often, because at the states that both agents reach, RLVB’s single-answer lines are right about as often as those of Base (w/ belief) (table 7). One such misreading occurs on cups, where the other cups hide look-alikes of the target that differ in color or shape. After lifting a cup with a same-color look-alike, RLVB submits that cup in 34% of cases on Qwen3-VL-4B and 55% on Qwen3-VL-8B, against 60 to 69% for Base (w/ belief). On Qwen3.5-4B, it does so in only 8%. With the standard budget, neither the harness check nor the belief term removes this error. On Qwen3-VL-8B, RLVB repeats such a look-alike answer in 89% of cases after the check. With the belief term, it submits the look-alike in 56% of cases.

Second, the agent’s steps must be able to reach sufficient evidence. On MiniGrid and MineSweeper, almost no agent reaches it, even with 150 moves. On Pro-Worlds, after a line that names one answer too early, the further steps of RLVB reach sufficient evidence in only 21 to 37% of such episodes. There, the reward hardly separates a step without evidence from the best step, and RLVB shows little or no gain (section 4.6). Without sufficient evidence, RLVB can also wait too long. For example, in MineSweeper it often moves the cursor until the turn limit instead of committing to its best answer.

The set of possible answers in a belief line states the **The belief line names only the possible answers.** posterior exactly only when every possible answer is equally likely, so the line cannot express finer degrees of certainty. On Search Room, RLVB on Qwen3.5-4B gives 16.7% of its submissions before every requested item has been found, against 6.7% for PPO (belief + action). On the other two search tasks, the gap is smaller

or reversed, with 17.3 against 13.3% on Blackout Search and 12.0 against 21.3% on Locked Storage. In most of these submissions, RLVB’s line states that every item is found, but one of the found items is a look-alike of another kind, such as a green tin taken for the green can. In contrast, the belief of PPO (belief + action) lists every place it has checked and what the place held, and this record also keeps look-alikes apart from the requested items. At the submission, this belief lists 8.3 places on average, in comparison to 2.0 for RLVB. A belief line that also records what has been checked may help on such tasks.

RLVB needs a task with known rules, because the environment can compute the exact **Known rules.** posterior only when it knows the prior over the hidden answer and the likelihood of each observation. Many puzzles, games, and simulated household tasks meet this condition. **RLVB needs these rules only during** **training, while at test time the agent acts on its own belief from its history alone.** For tasks with unknown or open-ended rules, the posterior must be estimated. The teacher’s lookahead cost also grows with the number of actions and observations, so very large action spaces need a shallower or sampled lookahead. The trained agents also stay far below the posterior teacher. Even with 150 moves, they reach at most 54.0% on Pro-Worlds, against 100% for the teacher with the standard budget of 35 moves (table 1). Over the first seven steps on Pro-Worlds, a step by the posterior teacher raises the posterior of the correct answer by 5.9% (figure 7). A step by Base (w/ belief), PPO (belief + action) or RLVB raises it by only 0.7 to 0.9% (table 46). The trained agents have not yet learned much of what the exact posterior allows.

## 6 Conclusion

Even with a larger budget, the base agents in our evaluations stop after a few steps. They commit while their own belief line still names several answers, or once this line names a single answer before the evidence does. To address this behavior, we use the privileged information of the simulator to compute the exact posterior of an evidence-seeking task and turn this posterior into a process reward at every turn. RLVB learns from this reward with a policy gradient, and RLVB (EM) learns from it with expectation maximization. Across three vision-language models and three benchmarks, both learners improve the base model in every setting. With a learner that, like GRPO, weights each sample against its group, the posterior process reward outperforms the outcome reward. RLVB also outperforms PPO with a process reward from an LLM judge on average. With 150 moves, RLVB outperforms the base model with a belief line and PPO with the judged reward in all nine settings. Its average gain over the base model with a belief line grows from 13.2% with the standard budget to 21.4%, and its average gain over PPO with the judged reward grows from 9.2 to 16.5%. RLVB gains most where the base agent commits early and its own steps can reach the evidence. The trained agent gains accuracy because it rarely commits while its belief line names several answers, because its line less often names a single answer too early, and because after a one-answer line it often takes further steps that can still reach sufficient evidence. A gate in the harness that enforces only the first change recovers part of this gain. RLVB also improves the base model on RoboQuest, where the exact posterior cannot be computed. We want to extend RLVB to tasks where the posterior must be learned, improve how it chooses the next step, and train the agent to read its observations correctly once its evidence is sufficient.

## References

Abbas Abdolmaleki, Jost Tobias Springenberg, Yuval Tassa, Rémi Munos, Nicolas Heess, and Martin Riedmiller. Maximum a posteriori policy optimisation. In *International Conference on Learning Representations (ICLR)*, 2018.

Joshua Achiam. Spinning up in deep reinforcement learning. https://spinningup.openai.com, 2018.

Arash Ahmadian, Chris Cremer, Matthias Gallé, Marzieh Fadaee, Julia Kreutzer, Olivier Pietquin, Ahmet Üstün, and Sara Hooker. Back to basics: Revisiting REINFORCE-style optimization for learning from human feedback in LLMs. In *Annual Meeting of the Association for Computational Linguistics (ACL)*, pages 12248–12267, 2024.

Karl Johan Åström. Optimal control of Markov processes with incomplete state information. *Journal of Mathematical* *Analysis and Applications*, 10(1):174–205, 1965.

Hao Bai, Yifei Zhou, Mert Cemri, Jiayi Pan, Alane Suhr, Sergey Levine, and Aviral Kumar. DigiRL: Training in-the-wild device-control agents with autonomous reinforcement learning. In *Advances in Neural Information Processing* *Systems (NeurIPS)*, 2024.

Shuai Bai et al. Qwen3-VL technical report. *arXiv preprint arXiv:2511.21631*, 2025.

Ruzena Bajcsy. Active perception. *Proceedings of the IEEE*, 76(8):966–1005, 1988.

David Blackwell. Conditional expectation and unbiased sequential estimation. *The Annals of Mathematical Statistics*, 18(1):105–110, 1947.

Dian Chen, Brady Zhou, Vladlen Koltun, and Philipp Krähenbühl. Learning by cheating. In *Conference on Robot* *Learning (CoRL)*, volume 100 of *PMLR*, pages 66–75, 2019.

Maxime Chevalier-Boisvert, Bolun Dai, Mark Towers, Rodrigo Perez-Vicente, Lucas Willems, Salem Lahlou, Suman Pal, Pablo Samuel Castro, and Jordan K. Terry. Minigrid & Miniworld: Modular & customizable reinforcement learning environments for goal-oriented tasks. In *Advances in Neural Information Processing Systems (NeurIPS),* *Datasets and Benchmarks Track*, 2023.

Deepro Choudhury, Sinead Williamson, Adam Goliński, Ning Miao, Freddie Bickford Smith, Michael Kirchhof, Yizhe Zhang, and Tom Rainforth. BED-LLM: Intelligent information gathering with LLMs and Bayesian experimental design. In *International Conference on Learning Representations (ICLR)*, 2026.

Sanjiban Choudhury and Paloma Sodhi. Better than your teacher: LLM agents that learn from privileged AI feedback. In *International Conference on Learning Representations (ICLR)*, 2025.

Yuan Shih Chow, Herbert Robbins, and David Siegmund. *Great Expectations: The Theory of Optimal Stopping*. Houghton Mifflin, 1971.

Alejandro Cuadron, Dacheng Li, Wenjie Ma, Xingyao Wang, Yichuan Wang, Siyuan Zhuang, Shu Liu, Luis Gaspar Schroeder, Tian Xia, Huanzhi Mao, Nicholas Thumiger, Aditya Desai, Ion Stoica, Ana Klimovic, Graham Neubig, and Joseph E. Gonzalez. The danger of overthinking: Examining the reasoning-action dilemma in agentic tasks. *arXiv preprint arXiv:2502.08235*, 2025.

Ganqu Cui, Lifan Yuan, Zefan Wang, Hanbin Wang, et al. Process reinforcement through implicit rewards. *Transac-* *tions on Machine Learning Research (TMLR)*, 2026.

Abhishek Das, Samyak Datta, Georgia Gkioxari, Stefan Lee, Devi Parikh, and Dhruv Batra. Embodied question answering. In *IEEE Conference on Computer Vision and Pattern Recognition (CVPR)*, 2018.

DeepSeek-AI. DeepSeek-V4.1-Flash: Pushing the limits of KV cache compression. Technical report, DeepSeek-AI, 2026. URL https://huggingface.co/deepseek-ai/DeepSeek-V4.1-Flash/blob/main/DeepSeek\_V41\_Tech\_Report. pdf.

Arthur P. Dempster, Nan M. Laird, and Donald B. Rubin. Maximum likelihood from incomplete data via the EM algorithm. *Journal of the Royal Statistical Society: Series B*, 39(1):1–38, 1977.

Monroe D. Donsker and S. R. Srinivasa Varadhan. Asymptotic evaluation of certain Markov process expectations for large time, I. *Communications on Pure and Applied Mathematics*, 28(1):1–47, 1975.

Lang Feng, Zhenghai Xue, Tingcong Liu, and Bo An. Group-in-group policy optimization for LLM agent training. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2025.

John H. Flavell. Metacognition and cognitive monitoring: A new area of cognitive–developmental inquiry. *American* *Psychologist*, 34(10):906–911, 1979.

Jonas Gehring, Kunhao Zheng, Jade Copet, Vegard Mella, Taco Cohen, and Gabriel Synnaeve. RLEF: Grounding code LLMs in execution feedback with reinforcement learning. In *International Conference on Machine Learning* *(ICML)*, pages 19034–19055, 2025.

Tilmann Gneiting and Adrian E. Raftery. Strictly proper scoring rules, prediction, and estimation. *Journal of the* *American Statistical Association*, 102(477):359–378, 2007.

Irving John Good. Rational decisions. *Journal of the Royal Statistical Society: Series B*, 14(1):107–114, 1952.

Peter D. Grünwald and A. Philip Dawid. Game theory, maximum entropy, minimum discrepancy and robust Bayesian decision theory. *The Annals of Statistics*, 32(4):1367–1433, 2004.

Daya Guo, Dejian Yang, Haowei Zhang, et al. DeepSeek-R1 incentivizes reasoning in LLMs through reinforcement learning. *Nature*, 645(8081):633–638, 2025.

Tuomas Haarnoja, Haoran Tang, Pieter Abbeel, and Sergey Levine. Reinforcement learning with deep energy-based policies. In *International Conference on Machine Learning (ICML)*, volume 70 of *PMLR*, pages 1352–1361, 2017.

Ronald A. Howard. Information value theory. *IEEE Transactions on Systems Science and Cybernetics*, 2(1):22–26, 1966.

Edward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and Weizhu Chen. LoRA: Low-rank adaptation of large language models. In *International Conference on Learning Representations* *(ICLR)*, 2022.

Bowen Jin, Hansi Zeng, Zhenrui Yue, Jinsung Yoon, Sercan Arik, Dong Wang, Hamed Zamani, and Jiawei Han. Search-R1: Training LLMs to reason and leverage search engines with reinforcement learning. In *Conference on* *Language Modeling (COLM)*, 2025.

Saurav Kadavath, Tom Conerly, Amanda Askell, Tom Henighan, Dawn Drain, Ethan Perez, Nicholas Schiefer, Zac Hatfield-Dodds, Nova DasSarma, Eli Tran-Johnson, et al. Language models (mostly) know what they know. *arXiv* *preprint arXiv:2207.05221*, 2022.

Leslie Pack Kaelbling, Michael L. Littman, and Anthony R. Cassandra. Planning and acting in partially observable stochastic domains. *Artificial Intelligence*, 101(1–2):99–134, 1998.

Muhammad Khalifa, Rishabh Agarwal, Lajanugen Logeswaran, Jaekyeom Kim, Hao Peng, Moontae Lee, Honglak Lee, and Lu Wang. Process reward models that think. *Transactions on Machine Learning Research (TMLR)*, 2026.

Kimi Team. Kimi k1.5: Scaling reinforcement learning with LLMs. *arXiv preprint arXiv:2501.12599*, 2025.

Diederik P. Kingma and Jimmy Ba. Adam: A method for stochastic optimization. In *International Conference on* *Learning Representations (ICLR)*, 2015.

Genshiro Kitagawa. Monte Carlo filter and smoother for non-Gaussian nonlinear state space models. *Journal of* *Computational and Graphical Statistics*, 5(1):1–25, 1996.

Philippe Laban, Hiroaki Hayashi, Yingbo Zhou, and Jennifer Neville. LLMs get lost in multi-turn conversation. In *International Conference on Learning Representations (ICLR)*, 2026.

Nathan Lambert, Jacob Morrison, Valentina Pyatkin, et al. Tulu 3: Pushing frontiers in open language model post-training. In *Conference on Language Modeling (COLM)*, 2025.

Guanghui Lan. Policy mirror descent for reinforcement learning: Linear convergence, new sampling complexity, and generalized problem classes. *Mathematical Programming*, 198(1):1059–1106, 2023.

Hung Le, Yue Wang, Akhilesh Deepak Gotmare, Silvio Savarese, and Steven C. H. Hoi. CodeRL: Mastering code generation through pretrained models and deep reinforcement learning. In *Advances in Neural Information Processing* *Systems (NeurIPS)*, 2022.

Jaewoo Lee, Archiki Prasad, Justin Chih-Yao Chen, Zaid Khan, Elias Stengel-Eskin, and Mohit Bansal. PRInTS: Reward modeling for long-horizon information seeking. In *Annual Meeting of the Association for Computational* *Linguistics (ACL)*, pages 34120–34138, 2026.

Sergey Levine. Reinforcement learning and control as probabilistic inference: Tutorial and review. *arXiv preprint* *arXiv:1805.00909*, 2018.

Hunter Lightman, Vineet Kosaraju, Yura Burda, Harri Edwards, Bowen Baker, Teddy Lee, Jan Leike, John Schulman, Ilya Sutskever, and Karl Cobbe. Let’s verify step by step. In *International Conference on Learning Representations* *(ICLR)*, 2024.

Dennis V. Lindley. On a measure of the information provided by an experiment. *The Annals of Mathematical Statistics*, 27(4):986–1005, 1956.

Renhang Liu, Navonil Majumder, Tej Deep Pala, and Soujanya Poria. RoboQuest: Generalist physical agents that search, inspect and test. *arXiv preprint arXiv:2610.10388*, 2026.

Zichen Liu, Changyu Chen, Wenjun Li, Penghui Qi, Tianyu Pang, Chao Du, Wee Sun Lee, and Min Lin. Understanding R1-Zero-like training: A critical perspective. In *Conference on Language Modeling (COLM)*, 2025.

Yiqing Ma and Jung-Hua Liu. Quantifying laziness, decoding suboptimality, and context degradation in large language models. *arXiv preprint arXiv:2512.20662*, 2025.

Marvin Minsky. Steps toward artificial intelligence. *Proceedings of the IRE*, 49(1):8–30, 1961.

Abhijnan Nath, Sifatul Anindho, and Nikhil Krishnaswamy. ECHO: Learning epistemically adaptive language agents with turn-level credit. *arXiv preprint arXiv:2606.29745*, 2026.

Thomas O. Nelson and Louis Narens. Metamemory: A theoretical framework and new findings. In *The Psychology* *of Learning and Motivation*, volume 26, pages 125–173. Academic Press, 1990.

Jan Peters, Katharina Mülling, and Yasemin Altun. Relative entropy policy search. In *AAAI Conference on Artificial* *Intelligence*, pages 1607–1612, 2010.

Lerrel Pinto, Marcin Andrychowicz, Peter Welinder, Wojciech Zaremba, and Pieter Abbeel. Asymmetric actor critic for image-based robot learning. In *Robotics: Science and Systems (RSS)*, 2018.

Linlu Qiu, Fei Sha, Kelsey Allen, Yoon Kim, Tal Linzen, and Sjoerd van Steenkiste. Bayesian teaching enables probabilistic reasoning in large language models. *Nature Communications*, 17:1238, 2026.

Qwen Team. Qwen3.5: Towards native multimodal agents. https://qwen.ai/blog?id=qwen3.5, February 2026.

C. Radhakrishna Rao. Information and the accuracy attainable in the estimation of statistical parameters. *Bulletin* *of the Calcutta Mathematical Society*, 37:81–91, 1945.

Stéphane Ross, Geoffrey Gordon, and Drew Bagnell. A reduction of imitation learning and structured prediction to no-regret online learning. In *International Conference on Artificial Intelligence and Statistics (AISTATS)*, pages 627–635, 2011.

John Schulman, Philipp Moritz, Sergey Levine, Michael Jordan, and Pieter Abbeel. High-dimensional continuous control using generalized advantage estimation. In *International Conference on Learning Representations (ICLR)*, 2016.

John Schulman, Filip Wolski, Prafulla Dhariwal, Alec Radford, and Oleg Klimov. Proximal policy optimization algorithms. *arXiv preprint arXiv:1707.06347*, 2017.

Zhihong Shao, Peiyi Wang, Qihao Zhu, Runxin Xu, Junxiao Song, Xiao Bi, Haowei Zhang, Mingchuan Zhang, Y. K. Li, Y. Wu, and Daya Guo. DeepSeekMath: Pushing the limits of mathematical reasoning in open language models. *arXiv preprint arXiv:2402.03300*, 2024.

Guangming Sheng, Chi Zhang, Zilingfeng Ye, Xibin Wu, Wang Zhang, Ru Zhang, Yanghua Peng, Haibin Lin, and Chuan Wu. HybridFlow: A flexible and efficient RLHF framework. In *European Conference on Computer Systems* *(EuroSys)*, 2025.

Avi Singh, John D. Co-Reyes, Rishabh Agarwal, et al. Beyond human data: Scaling self-training for problem-solving with language models. *Transactions on Machine Learning Research (TMLR)*, 2024.

Joykirat Singh, Zaid Khan, Archiki Prasad, Justin Chih-Yao Chen, Akshay Nambi, Hyunji Lee, Elias Stengel-Eskin, and Mohit Bansal. Agent-BRACE: Decoupling beliefs from actions in long-horizon tasks via verbalized state uncertainty. *arXiv preprint arXiv:2605.11436*, 2026.

Richard S. Sutton and Andrew G. Barto. *Reinforcement Learning: An Introduction*. MIT Press, 2nd edition, 2018.

Stone Tao et al. Demonstrating GPU parallelized robot simulation and rendering for generalizable embodied AI with ManiSkill3. In *Robotics: Science and Systems (RSS)*, 2025.

Manan Tomar, Lior Shani, Yonathan Efroni, and Mohammad Ghavamzadeh. Mirror descent policy optimization. In *International Conference on Learning Representations (ICLR)*, 2022.

Jonathan Uesato, Nate Kushman, Ramana Kumar, Francis Song, Noah Siegel, Lisa Wang, Antonia Creswell, Geoffrey Irving, and Irina Higgins. Solving math word problems with process- and outcome-based feedback. *arXiv preprint* *arXiv:2211.14275*, 2022.

Abraham Wald. *Sequential Analysis*. John Wiley & Sons, 1947.

Yanming Wan, Jiaxing Wu, Marwa Abdulhai, Lior Shani, and Natasha Jaques. Enhancing personalized multi-turn dialogue with curiosity reward. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2025.

Kangrui Wang et al. VAGEN: Reinforcing world model reasoning for multi-turn VLM agents. In *Advances in Neural* *Information Processing Systems (NeurIPS)*, 2025a.

Zekang Wang, Zhe He, Borong Zhang, Edan Toledo, and Steven Morad. Investigating memory in model-free RL with POPGym Arcade. In *International Conference on Machine Learning (ICML)*, 2026a.

Zihan Wang, Kangrui Wang, et al. RAGEN: Understanding self-evolution in LLM agents via multi-turn reinforcement learning. *arXiv preprint arXiv:2504.20073*, 2025b.

Zihan Wang, Chi Gui, Xing Jin, Qineng Wang, Licheng Liu, Kangrui Wang, Shiqi Chen, Linjie Li, Zhengyuan Yang, Pingyue Zhang, Yiping Lu, Jiajun Wu, Li Fei-Fei, Lijuan Wang, Yejin Choi, and Manling Li. RAGEN-2: Reasoning collapse in agentic RL. In *International Conference on Machine Learning (ICML)*, 2026b.

Jason Wei, Xuezhi Wang, Dale Schuurmans, Maarten Bosma, Brian Ichter, Fei Xia, Ed Chi, Quoc V. Le, and Denny Zhou. Chain-of-thought prompting elicits reasoning in large language models. In *Advances in Neural Information* *Processing Systems (NeurIPS)*, 2022.

Yuxiang Wei, Olivier Duchenne, Jade Copet, Quentin Carbonneaux, Lingming Zhang, Daniel Fried, Gabriel Synnaeve, Rishabh Singh, and Sida I. Wang. SWE-RL: Advancing LLM reasoning via reinforcement learning on open software evolution. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2025.

Ronald J. Williams. Simple statistical gradient-following algorithms for connectionist reinforcement learning. *Machine* *Learning*, 8:229–256, 1992.

Rui Yang et al. EmbodiedBench: Comprehensive benchmarking multi-modal large language models for vision-driven embodied agents. In *International Conference on Machine Learning (ICML)*, volume 267 of *PMLR*, pages 70576– 70631, 2025.

Jiarui Yao, Ruida Wang, Hao Bai, and Tong Zhang. Future-KL regularized GRPO: Process-level credit assignment from *f*-divergence regularization. *arXiv preprint arXiv:2601.10201*, 2026.

Shunyu Yao, Jeffrey Zhao, Dian Yu, Nan Du, Izhak Shafran, Karthik Narasimhan, and Yuan Cao. ReAct: Synergizing reasoning and acting in language models. In *International Conference on Learning Representations (ICLR)*, 2023.

Qiying Yu et al. DAPO: An open-source LLM reinforcement learning system at scale. In *Advances in Neural* *Information Processing Systems (NeurIPS)*, 2025.

Eric Zelikman, Yuhuai Wu, Jesse Mu, and Noah D. Goodman. STaR: Bootstrapping reasoning with reasoning. In *Advances in Neural Information Processing Systems (NeurIPS)*, 2022.

Weihao Zeng, Yuzhen Huang, Qian Liu, Wei Liu, Keqing He, Zejun Ma, and Junxian He. SimpleRL-Zoo: Investigating and taming zero reinforcement learning for open base models in the wild. In *Conference on Language Modeling* *(COLM)*, 2025.

Zhenru Zhang, Chujie Zheng, Yangzhen Wu, Beichen Zhang, Runji Lin, Bowen Yu, Dayiheng Liu, Jingren Zhou, and Junyang Lin. The lessons of developing process reward models in mathematical reasoning. In *Findings of the* *Association for Computational Linguistics: ACL 2025*, pages 10495–10516, 2025.

Yifei Zhou, Andrea Zanette, Jiayi Pan, Sergey Levine, and Aviral Kumar. ArCHer: Training language model agents via hierarchical multi-turn RL. In *International Conference on Machine Learning (ICML)*, pages 62178–62209,

2024.

## Supplementary Material

## Contents

A**The posterior teacher in detail . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 35**

B**The process reward in detail . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 36**

C**The two learners in detail . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 37**

C.1 Shared by both learners . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

C.2 The EM learner . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

C.3 The policy-gradient learner . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

C.4 One family of weights . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

D**What the lookahead adds . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 41**

E**Benchmarks in detail . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 42**

F**Results per task . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 42**

G**The posterior teacher on every task. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 47**

H**Settings of the RLVB runs . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 47**

I**The PPO (belief + action) baseline. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 48**

J**Settings of the baselines . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 49**

K**Why RLVB works: details . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 49**

K.1 The evidence at the answer . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

K.2 When the agents commit . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

K.3 The value of a step . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

K.4 The check in the harness . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

K.5 The on-policy variant . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

K.6 Examples . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . .

L**Sampling in phases against on-policy sampling . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 64**

M**Training without the belief line. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 65**

N**A larger move budget in detail . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 66**

O**Open beliefs . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 67**

P**The belief term and early answers. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 69**

Q**Behavior at both budgets . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 70**

R**A belief gate in the harness . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 74**

S**On-policy DAgger . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 75**

T**A larger thinking budget . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 77**

U**Two case studies. . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . . 78**

## A The posterior teacher in detail

This section describes the posterior teacher of section 3.2 in detail.

In equation (3), *V*(0)(*b*) = log *c*(*t*)+log ˆ*ρ*+(*b*). Here ˆ*ρ*+is an upper confidence bound on

**Boundary values.**

ˆ*ρ* that adds one standard deviation (equation (13)), so this bound is high for belief classes with few measured

answers. The lookahead thus gives a high value to evidence that leads to these classes. After an evidence

action at time *t*, the posterior *ba,o*is the belief at time *t* + 1. At the step limit *t* = *T*, a belief has the value

log *c*(*t*) + log ˆ*ρ*(*b*), as does a belief that identifies the answer. For an answer with *b*(*y*) = 0, we floor the

accuracy at 10*−*9, so such an answer has the value log *c*(*t*) + log 10*−*9. An outcome that ends the episode

without an answer, such as a revealed mine, has the value of knowing nothing, log *c*(*t*) + log(1*/|*Θ*|*).

A lookahead of depth 2 evaluates every pair of evidence actions with their observations.

**Task lookaheads.**

Its cost therefore grows as (*|A| |O|*)2Bayes updates per history, where *O* is the set of observations. This cost

holds only for the depth-2 recursion of equation (3), which we use for the Tabletop tasks. The other tasks

have many evidence actions, so each of these tasks computes the same kind of value, log *c*(*t*) + log ˆ*ρ*, with its

own lookahead. MiniGrid, FrozenLake and Sokoban give each move the value of the best view that a shortest

plan starting with this move reaches. MineSweeper values each reveal by the posterior after it.

The average of log ˆ*ρ* counts progress at every step, because each halving of the

**Why the logarithm.**

possible answers adds log 2, whether it comes early or late. For a uniform posterior, this average is the

expected information gain on the answer. In contrast, when the answers are many, the average of ˆ*ρ* itself

stays close to 0 until the answer is almost decided. For example, on a 6 *×* 6 MineSweeper board with 6 mines

and 1,947,792 mine sets, the average of ˆ*ρ* cannot rank the actions. This average also gives almost no cost to

a risk that ends the episode.

ˆ*ρ*(*b*) is the measured answer accuracy of the agent:

**Answer accuracy.**

*ry* =*b*(*y*)

ˆ*ρ*(*b*) = *b*max ˆ*φκ*(*b*)*,*

1 P

*ω∈*Ω*κ* ̄*n*

4 +P

ˆ*φκ* =

*y∈ωry*

4 +P

*,*

*b*max

(12) *.*

̄*n*

*nω*

*ω∈*Ω*κ*

The belief class *κ*(*b*) is the number of answers still possible, capped at 4. ˆ*φκ* is the mean of *r* over the agent’s

answers in class *κ*, with a prior mean of 1 and 4 pseudo-counts. Each *ry* is taken at the belief where the

agent gave the answer *y*. ˆ*φ* = 1 when the agent always names the most probable answer. For each cell

*ω* = (scene*,* belief class), each update gives one measurement, the mean of *r* over all of the agent’s answers

in *ω*. *nω* is the number of answers in *ω*.  ̄*n* is the mean of *nω* over all cells measured in the same update as *ω*.

Ω*κ* is the set of cells of class *κ* measured so far over all updates. Because the measurement of a cell replaces

a single sample by its conditional mean given the cell, it has a smaller variance than one sample, as in the

Rao–Blackwell theorem (Rao, 1945; Blackwell, 1947). The episodes that start with random evidence actions

(section C.1) keep each belief class measured.

1

*ω∈*Ω*κ* ̄*n*

The estimate ˆ*φκ* is the mean of a Beta posterior with parameters *Aκ* = 4+P

P

*y∈ωry* and *Aκ* +*Dκ* =

4 +P

*nω*

*ω∈*Ω*κ*

̄*n*. The upper confidence bound adds one standard deviation of this posterior:

ˆ*ρ*+(*b*) = min  1*, b*max ( ˆ*φκ* + sd*κ*) *κ* = *κ*(*b*)*,* *,*

s

(13) *Aκ Dκ*

(*Aκ* + *Dκ*)2(*Aκ* + *Dκ* + 1)*.*

sd*κ* =

In equation (4), we normalize the step level over the groups *G*(*b*) of evidence actions with

**Teacher policy.**

equal values *Q*(2)(*b, ·*), and each action in a group gets the full probability of its group. The step level of

*π∗*is thus a distribution over groups. If *b* identifies the answer, *p*ans = 1. An answer outside the support

of *b* gets the floor value defined above for *b*(*y*) = 0. An action that cannot be executed in the environment

uses up the turn, so it has the value of an answer one step later, log *c*(*t* + 1) + log ˆ*ρ*(*b*). The log-probability

log *π∗*(*u | b*) has the floor *−*200. *π∗*depends on the agent only through ˆ*ρ*. Where the agent’s answers are not

reliable, *Q*(*b, y*) is low and *π∗*asks for more evidence.

**Proposition 1** (What the teacher optimizes). *Suppose the lookahead reaches the step limit and* ˆ*ρ is the true*

*answer accuracy of the agent. Then, as τ →*0*, the best action of π∗maximizes* E     log *c*(*Tstop*) ˆ*ρ*(*bTstop*) *.*

*Proof sketch.* We have max*y Q*(*b, y*) = log *c*(*t*) + log ˆ*ρ*(*b*). With depth *n ≥T −t*, equation (3) is therefore

the Bellman recursion of the stopping problem with the reward log *c*(*t*) + log ˆ*ρ*(*b*) at the stop. By backward

induction on the steps left, *V*(*n*)is its optimal value. As *τ →*0, *π∗*puts all its mass on the maximizers of

the values.

The criterion of proposition 1 is the expected log of the discounted answer accuracy. The proposition holds

for the recursion of equation (3), while with depth 2, *Q*(2)approximates the optimum of the criterion. The

task lookaheads above approximate this recursion. The teacher’s criterion differs from the expected return,

which satisfies E\[*G*\] = E   if ˆ*ρ* is the true accuracy. By Jensen’s inequality, the criterion is *c*(*T*stop) ˆ*ρ*(*bT*stop)

then a lower bound on log E\[*G*\]. The gap between the two makes the teacher averse to risk.

## B The process reward in detail

This section describes the process reward in equation (5) in detail. Its action term, which scores the action

against the teacher, is the reward for RLVB. The teacher acts on the exact belief *b*, which the simulator can

verify. The belief term gives a variant of the reward that also scores the stated belief line against *b*. We use

this variant in RLVB (EM), in the ablation in section 4.4 and in the runs of table 4.

The action term scores the agent’s action against the teacher policy *π∗*. Inside one level of

**Action term.**

equation (4),

̄*Q*(*b, u*)

log *π∗*(*u | b*) =

+ *νV*(*b*)*,*

*τ*

*νV*(*b*) = log *PV*(*b*) *−*logP

(14)

*u′∈Ve*  ̄ *Q*(*b,u′*)*/τ,*

where  ̄*Q*(*b, u*) = *Q*(*b, y*) for an answer *u* = *y*, and  ̄*Q*(*b, u*) = *Q*(2)(*b, a*) for an evidence action *u* = *a*. The level

*V* of *u* is either “answer”, with *P*answer = *p*ans, or “step”, with *P*step = 1 *−p*ans and a sum over the groups

*G*(*b*). Because *νV*(*b*) depends only on *b* and on *V*, the action term is a soft advantage of the lookahead values

in units of *τ*. An action whose value is one nat below the best costs 1*/τ* nats, in comparison to *m* nats in *S*

for a line that leaves out all of the posterior mass.

The belief language is the set of lines Possible: *v*1*, . . . , vn* with distinct values *vi ∈*Θ,

**Belief language.**

plus the open line Possible: all, which rules out nothing. We read a line in the language exactly as its set

*B ⊆*Θ, and the open line as *B* = Θ. Any other text is outside the language and receives the floor of every

term. A line read as a set states only the support of *bt*, so it states *bt* itself only when *bt* is flat on its support.

This is the case, for example, when each observation is either possible or impossible under each target. The

last belief line in the prompt is the agent’s own earlier estimate. In the variant with the belief term, the

teacher still scores each new line against *bt*, which comes only from the evidence. A line that copies an earlier

mistake thus scores low.

The stated distribution ˆ*bβ* is uniform on *B* with the log-probability floor

**Properties of the log score** *S*.

*−m* outside *B*. Then *S*(*β*; *b*) = E*θ∼b*\[logˆ*bβ*(*θ*)\] = *−b*(*B*) log *|B| −m* (1 *−b*(*B*)).

• The log score is proper (Gneiting and Raftery, 2007), which means that among normalized distributions, none gets a higher expected score under *b* than *b* itself. Because ˆ*bβ* is not normalized and names only a set, the property holds in the two forms below.

• When *b* is flat on its support and *m \>* 1 + log *|*Θ*|*, the exact line *β∗*gets the highest score.

• When *b* is not flat, the best set can leave out targets of small mass. Adding a target of mass *δ* to *B* raises       *S* only when *δ* *m −*log(*|B|* + 1) *\> b*(*B*) log (*|B|* + 1)*/|B|* . This holds when *δ* is above about 1*/*(*m|B|*).

Let  ̃*bβ* be the belief stated by the line. This belief holds the targets that agree

**The decision score** *S***dec**.

with the line and, outside MineSweeper, also the targets already excluded by the evidence. Let *aβ* be the

teacher’s action when  ̃*bβ* is its posterior. Then *S*dec(*β*; *b*) = log *π∗*(*aβ | b*), averaged over *aβ* when the teacher’s

best actions tie. If the task cannot read a line as a belief, the line receives the floor *−*200. Every decision

problem has its own proper scoring rule, the value of the act implied by a belief (Grünwald and Dawid,

2004; Gneiting and Raftery, 2007), and *S*dec is this rule for the teacher’s problem. The exact line implies the

teacher’s own action, so it receives the highest score. *S*dec is proper but not strictly proper, because lines

that imply the same act tie. Since the sum of a strictly proper and a proper score is strictly proper, adding

*η S* with any *η \>* 0 keeps the exact line the unique best line.

*W*(*β*; *b*) = *−m |B \\ B∗|/|B|* is *−m* times the line’s probability outside the support

**The mirror term** *W*.

*B∗*of *b*, with the line read as uniform on its options. *W* mirrors the miss term *−m* (1 *−b*(*B*)) of *S*. For

example, a line two times too wide pays about *m/*2, as does a line that leaves out half of the posterior.

Because *W* = 0 for the exact line and for every line inside it, the exact line keeps its score and the term

needs no new constant. When the agent is not sure whether an option is still possible, the line with the best

expected *S* + *W* keeps the option if it is more likely possible than impossible. Each task maps the line to *B*

and the posterior to *B∗*with its own parser.

Table 13 gives the log-score part of the belief term for three lines.

**An example with three lines.**

*SW* *S* + *W*

Belief line

*−*1*.*10 *−*1*.*10

Possible: 3, 6, 7 (exact) *−*2*.*77 *−*40*.*6 *−*43*.*4

Possible: all *−*50*.*0 *−*50*.*0 *−*100*.*0

Possible: 1, 2, 8

**Table 13** The log-score part of the belief term for three lines, when *b* is uniform on the targets 3, 6 and 7 out of

*|*Θ*|* = 16 and *m* = 50. Under *S* alone, the open line is almost as good as the exact line. The mirror term *W*, however,

penalizes a line that is too wide almost as much as a wrong line (*−*40*.*6 against *−*50*.*0).

Every term of *R* is a log-probability or a non-positive score, and hence *R ≤*0. With

**Likelihood view.**

*α* = 1, *eR*lies in (0*,* 1\] and acts as the likelihood of the decision under the teacher. The likelihood view holds

for *R* without the length reward of section C.1, because that reward adds *Cℓi ≤C/*2 to the weights. *R* does

not depend on the reasoning *z*, so the reasoning gets credit only through its effect on the probability of the

decisions.

## C The two learners in detail

Both learners of RLVB use the sampled turns, rewards, phases and KL limit described in section C.1, but they

differ mainly in how they weight the sampled turns. Section C.2 describes EM, and section C.3 describes the

policy gradient. Section C.4 shows that their weights are two limits of one family. Table 26 gives the settings

of each reported run.

**C.1 Shared by both learners**

**Proposition 2** (Improved policy). *For each history h,*

E*πR −α* KL(*π ∥πk*) = *α* log *Zk*(*h*) *−α* KL(*π ∥qk*)*,*

(15)

*Zk*(*h*) = E*x∼πk* *eR*(*h,x*)*/α*  *,*

*with qk as in equation* (8)*. Thus qk is the unique maximizer of* E*πR −α* KL(*π ∥πk*)*.*

*Proof.* This is the Gibbs variational principle (Donsker and Varadhan, 1975). Write *π* for *π*(*· | h*). Then

E*πR −α* KL(*π ∥πk*) = *−α* E*π* log *πkeR/α* = *−α* E*π* log *π* *π* *qkZk*, which is the right side. The KL term on the right

side is zero only at *π* = *qk*.

The self-normalized weights show only the order of the samples and do not change when

**Accepted actions.**

the same constant is added to every *R*. We therefore accept a turn only when *π∗*(*u | b*) *≥π∗*(*u*best *| b*)*/*20,

where *u*best is the action of highest probability under *π∗*. With EM, a turn with a rejected action gets weight

0 whatever its belief line, which in the Bayes view means that its likelihood is 0. With the belief term and

without this rule, the floor of the line score could give the weight to a rejected action when every line leaves

out part of the posterior. Formally, the E-step uses the score  ̃*R*(*h, x*) = *R*(*h, x*) for an accepted turn and

̃*R*(*h, x*) = *−∞*otherwise. Proposition 2, the Bayes view and equation (19) then hold with  ̃*R* in place of *R* at

every history with an accepted turn.

With the action term alone, a history is covered when one of its turns has an accepted

**Covered histories.**

action. With the belief term, that turn must also have a belief line within 2 nats of the exact line. If no turn

of the first round covers the history, the trainer samples one more round of *N* = *KM* turns (algorithm 2),

with 2*K* reasonings in all. With or without this extra round, the trainer then fits the history with its accepted

turns. With the belief term, the loose threshold of 2 nats decides whether to sample more, while a tight

threshold of 0.1 nats in the M-step decides whether a line is a target.

A history has no positive target when it has no accepted turn. With the

**Histories without a target.**

belief term, it also has no positive target when none of its accepted turns names any of the posterior mass.

Such a history gets no weight in the M-step.

Within one history, let *|zi|* be the number of reasoning tokens of turn *i*, and let *si* =

**Length reward.**

2*−*(*|zi| −*min*j |zj|*)*/*(max*j |zj| −*min*j |zj|*) be its length score, as in Kimi k1.5 (Kimi Team, 2025). A turn is

correct when its action is accepted and, with the belief term, its line is also within 2 nats of the exact line. A

correct turn gets *ℓi* = *si*, so shorter correct reasoning gets more weight. An incorrect turn gets *ℓi* = min(0*, si*),

so a short incorrect turn gets no bonus and a long one gets a penalty. All *ℓi* = 0 when every reasoning has

the same length. From phase 0 on, the E-step weights add *C ℓi* to *R* with *C* = 4.

For both learners, three rules decide how the trainer fits a turn. First, with the

**Fitting the turns.**

belief term, a fitted turn trains its whole text only when its belief line is verified, which requires *S*(*β*; *b*) *≥*

*S*(*β∗*; *b*) *−*0*.*1. Otherwise, its belief-line tokens are not counted and its reasoning gets weight 0, so the turn

trains its accepted action alone, with the reasoning and the line kept as context. With the action term alone,

every fitted turn trains its whole text. For the policy gradient, this first rule applies only to turns with

positive weights, and a turn with a negative weight keeps all of its tokens. Second, a turn has two blocks

of tokens, the reasoning and the decision, and each block takes its own gradient step with its own clip of

the gradient norm. This split keeps the long and noisy gradient of the reasoning from setting the pace of

the short decision block, while the objective and its minimizer stay the same. Third, the likelihood *πϕ* uses

the sampler of the policy, so the fixed point of the fit is the policy used by the agent. For the reasoning,

the likelihood uses the sampling temperature, the top-*p* and top-*k* cuts and the presence penalty. For the

decision, it uses the same temperature and presence penalty with no cut. Under a cut, the likelihood of a

token is its tempered probability renormalized over the kept tokens. The sampled token always counts as

kept.

Let *µk* be the distribution of the histories *h* of phase *k*. In phase *k*, the

**Histories and sample sets.**

teacher action replaces the agent action with probability *ξk* = *ξ*0 *γk*. As in DAgger (Ross et al., 2011), the

share of teacher actions in *µk* thus decreases with *k*. In our runs with two phases, the probability *ξk* falls

from 0.5 to 0.465, and in the ten phases on Qwen3.5-4B, where *γ* = 0*.*9856, it falls to 0.439. On half of

the training scenes, one more episode starts with random evidence actions, which keeps each belief class

measured (equation (12)). Because *qk* does not change inside a phase, the samples of *πk* stay valid for all

of its updates, so one sample set of *H* histories serves the whole phase. Following the dynamic sampling of

DAPO (Yu et al., 2025), we draw the batches in random passes and only from histories that give a gradient.

These are the histories in which one of the agent’s own turns has an accepted action.

Because the M-step fits only a few samples of *qk* at each history, it can also fit their noise. To

**KL limit.**

limit this fit to the noise, the trainer computes KL(*πk ∥πϕ*) after each update. It computes this KL exactly

at every token position of the probe turns, which are turns of *πk* from the first batch of the phase:

1

∆*k*(*ϕ*) = *|P|*

*πk*(*v | x\<p*) log*πk*(*v | x\<p*)

*v*

X

X

*p∈P*

(16)

*πϕ*(*v | x\<p*)*≤ε,*

where *P* is the set of token positions of the probe turns, *x\<p* is the prefix before position *p*, and *v* runs

over the vocabulary at the sampling temperature. When ∆*k \> ε*, the phase stops, and the model after that

update is *πk*+1. This rule follows the early stop of PPO implementations at 1.5 times a target KL (Schulman

et al., 2017; Achiam, 2018) and the KL limit in the M-step of MPO (Abdolmaleki et al., 2018).

**C.2 The EM learner**

Algorithm 2 gives all the steps of RLVB with the EM learner.

Let *O* be the event “the teacher approves the turn”, with *p*(*O | h, x*) = *eR*(*h,x*)*/α*, which is a

**Bayes view.**

probability because *R ≤*0. Then *qk*(*x | h*) = *p*(*x | h, O*) under the prior *πk*. The E-step is Bayes’ rule, and

the M-step is the M-step of EM (Dempster et al., 1977).

*R* depends on the decision *d* only. Thus

**Factors of** *q*.

*qk*(*z, β, u | h*) *∝πk*(*z | h*) | {z } reasoning

*· πk*(*u | h, z, β*) *π∗*(*u | b*)1*/α* | {z } action

*· πk*(*β | h, z*) *eRβ*(*β*;*b*)*/α* | {z } belief line

(17)

*,*

with *Rβ* = *S*dec + *η* (*S* + *W*) the belief term of equation (5). For the action, with *α* = 1, *qk* is the normalized

product of the policy and the teacher policy. For the belief line, *Rβ* = 0 with the action term alone, so a line

gains weight only through the actions that follow it. With the belief term, *qk* also moves the policy toward

lines with a high belief score. For the reasoning, *qk*(*z | h*) *∝πk*(*z | h*) E*d∼πk*(*·|h,z*)\[*eR*(*h,d*)*/α*\]. This factor only

reweights the reasoning of *πk*, so no teacher text is a target for *z*.

The M-step projects *qk* onto the model class by a weighted maximum likelihood on the

**The M-step.**

samples of the agent: E*h* KL    *πk*+1 = arg min *qk*(*· | h*) *∥πϕ*(*· | h*)

*ϕ*

P

*≈*arg max

*h*

*ϕ*

(18)

P*N* *i*=1ˆ*wi* log *πϕ*(*xi | h*)*.*

The trainer draws *J* turns from the weights by systematic resampling (Kitagawa, 1996) and fits each draw

with the weight 1*/J*, so the expected gradient is that of the weighted loss. The weights are not negative

and sum to 1 at each history, so the probability of a turn with a small weight goes down only because the

probabilities sum to 1. With these weights, the update needs no critic and no group baseline.

The prior *πk* stays fixed for the updates of phase *k*, and at the end of the phase, *πk*+1 = *πϕ*.

**Mirror descent.**

Phase 0 uses the base model *π*0. If each projection is exact and *R* is fixed,

*πk ∝πk−*1 *eR/α* *πk ∝π*0 *ekR/α,* *⇒*

(19)

*πk*(*u | h, z, β*) *∝π*0(*u | h, z, β*) *π∗*(*u | b*)*k/α.*

Phase *k* thus has the effective temperature *α/k*, so the policy moves to the maximizers of *R* as *k* increases.

These maximizers are the teacher’s best action and, with the belief term, also the exact line *β∗*. Each phase

**Algorithm 2** RLVB with all its steps and the EM learner. This is the full form of algorithm 1.

**Input:** the base model *π*0, the training scenes, *k*max phases, *U* updates for each phase, the KL limit *ε*

1: **for** *k* = 0*,* 1*, . . . , k*max *−*1 **do** *πk ←*the current model, the prior of phase *k*.

2: Run own episodes of *πk* on new scenes, with the teacher action at probability *ξ*0 *γk*, and random-step

3: episodes on half of the scenes. *D ←H* histories from the turns of these episodes.

4: **for** each history *h* in *D* **do**

5: (E-step)

Sample *K* reasonings *z ∼πk*(*· | h*), and *M* decisions *d ∼πk*(*· | h, z*) after each.

6: Score each turn: *Ri* = *S*dec(*βi*; *b*) + *η* \[*S*(*βi*; *b*) + *W*(*βi*; *b*)\] + log *π∗*(*ui | b*).

7: If no accepted turn has a line within 2 nats of the exact line, sample one more round.

8:    *wi* = softmax*i* (*Ri* + *C ℓi*)*/α* over the accepted turns, *wi* = 0 for the others.

9:

**for** each of the *U* updates **do**

10: (M-step) Take *L* histories from *D* in random passes, and *J* draws from *w* at each.

11:

Update *ϕ* to increaseP P *iwi* log *πϕ*(*xi | h*). A turn with an unverified line trains its action only.

12: *h* If ∆*k*(*ϕ*) *\> ε* on the probe turns of *πk*: stop the phase.

13:

14: **return** *πϕ*

is a mirror-descent step on *R*, as in policy mirror descent (Lan, 2023; Tomar et al., 2022). Unlike standard

policy mirror descent, the step uses the teacher score *R* in place of the Q-function of the current policy. In

practice, *R* is not fixed, because ˆ*ρ* is measured again at every update. In addition, *µk* changes from phase to

phase. Equation (19) thus describes the ideal case.

**C.3 The policy-gradient learner**

The policy gradient uses the histories, turns and rewards above but replaces the weights of the E-step by

those of equation (10). Let *ri* = *R*(*h, xi*) + *Cℓi* be the reward of turn *i* with its length term. At each history, 1 P

we compute the advantages *Ai* =  ̃*ri −* *N−*1

*j̸*=*i* ̃*rj* over all of its sampled turns, the extra round included.

Here  ̃*ri* = max(*ri,* max*j rj −χ*) raises every reward to at least the best one minus *χ* = 20 nats, so a turn with

a very low reward cannot raise the advantages of all the others. The advantages also stay in \[*−χ, χ*\]. The

weight of a turn is *wi* = *ζAi/N*, with one factor *ζ* per mini-batch. As with the weights of EM, the factor

*ζ* makes the absolute weights of a mini-batch sum to the number of its histories with a target. This factor

only balances the mini-batches, because we use Adam (Kingma and Ba, 2015) and clip the gradient norm

of each block. We do not divide by the standard deviation of the group, because the rewards are already in

nats and dividing would also give large weights to a group of nearly equal rewards. A turn with a rejected

action gets a weight of at most zero, so its probability can be lowered but never raised. Unlike EM, which

draws turns from the weights, the policy gradient fits every turn with a nonzero weight. Because a phase

uses its turns for several updates, a block with a positive weight stops contributing once its mean log-ratio

to *πk* per counted token rises above log(1 + *δ*). A block with a negative weight stops once this log-ratio falls

below log(1 *−δ*). We use *δ* = 0*.*2 and compute the log-ratio once per phase. This rule follows the clipped

probability ratio of PPO (Schulman et al., 2017).

In our runs, the policy gradient fitted up to about 1,000 turns per update and EM about 300. This is because

the policy gradient gives a weight to every sampled turn, and the draws of EM fall on the few turns of high

reward. The steps of the policy gradient were also larger.

RLVB in table 1 is trained with the action term in equation (5) alone, so

**The reported runs of RLVB**.

the rules above for the belief term do not apply to it. These rules apply to RLVB (EM) and to the ablation

runs with the belief term in table 4. For the two Qwen3-VL models, the training takes 50 updates in phases

of 25 updates, and each phase has a sample set of 1,200 histories, of which 800 are used. Qwen3.5-4B learns

faster. With phases of 25 updates, its reasoning became very short. Every 5 updates, we therefore give it a

new sample set of 240 histories, of which 160 are used. We train it for 50 updates with no length reward.

**C.4 One family of weights**

The two weightings are two limits of one family. Let *r*1*, . . . , rN* be the rewards of the turns at a history,  ̄*r*

their mean, and *ωα* *i*= *eri/α/* P

*jerj/α* the EM weights at temperature *α*, without the acceptance rule.

**Proposition 3.** *(i) As α →*0*, ωαputs all of its weight on the turns of highest reward. (ii) As α →∞,* 1

*α* (*ωα* P *i−*1*/N*) *→*(*ri −* ̄*r*)*/N. (iii) The leave-one-out advantage is ri −* *N−*1

*N*

*j̸*=*irj* = *N−*1(*ri −* ̄*r*)*.*

*j*= *e*(*ri−rj*)*/α* tends to 0 whenever *ri \< rj*. For (ii), *er/α* = 1 + *r/α* + *O*(*α−*2), which

*Proof.* For (i), *ωα* *i/ωα* */N* + *O*(*α−*2). For (iii),P

gives *ωα*    *i*= 1 + (*ri −* ̄*r*)*/α*

*j̸*=*irj* = *N*  ̄*r −ri*.

When the floor, the limit *χ* and the acceptance rule are left out, the weights of the policy gradient at each

history are, by (ii) and (iii), lim*α→∞α* (*ωα* *i−*1*/N*) times the positive factor *ζN/*(*N −*1). The weights of

the policy gradient thus become the centered EM weights *ωα* *i−*1*/N* at high temperature, while EM uses

the uncentered weights. At the first update of a phase, *πϕ* = *πk* and E*x∼πk*   *∇ϕ* log *πϕ*(*x | h*) = 0, so the

centered and the uncentered weights give the same expected gradient of equation (9). Their steps differ by

a term of mean zero. By (i), EM at a low temperature fits only the best turn of each history, as rejection-

sampling fine-tuning does (Zelikman et al., 2022). Our EM uses *α* = 1, where *eR*is the teacher’s probability

of approving the turn.

The two learners differ in how far they move from *πk* on the same turns. Because the EM weights are non-

negative and sum to one at each history, the loss of equation (9) is smallest when *πϕ* matches them on the

sampled turns. The EM fit then settles near *qk*. The policy gradient, in contrast, also has negative weights,

which keep lowering the probability of poor turns. Its steps are bounded only by the ratio clip and the KL

limit of equation (16).

## D What the lookahead adds

To see what the lookahead adds without training a model, we play the 756 test games of HiddenGames with

the teacher alone. The teacher knows the exact posterior and answers like a perfect answerer, so its ˆ*ρ* stays

at its prior. At each step, the teacher takes the action of highest value. Table 14 compares the step chosen

by the lookahead with a random legal step. With both rules, the episode ends at the turn where the teacher

would answer.

Accuracy (%) Steps

Task lookahead random lookahead random

MineSweeper 83.0 10.7 11.0 21.2

MiniGrid KeyCorridor 48.7 8.3 58.7

FrozenLake 33.1 4.1 8.0

Sokoban 23.2 5.9 12.7

Tabletop lamps 3.5 3.5

Tabletop cups 2.2 2.2

Tabletop blocks 1.9 2.0

All 756 games 97.8 57.1 5.2 15.1

**Table 14**

\[Standard budget\] The teacher alone on the test

games of HiddenGames. It takes the step of its lookahead

or a random legal step. The results of the random steps are

averaged over three seeds.

Game Board Answers Split

Face, Turtle, Rocket, Balloon 10 *×* 10 8 training 10 *×* 10

Sailboat, Barn, Lantern 8 training 9 *×* 9

Fish 8 training 10 *×* 10

Bird, Bell, Bee, Candle 8 other 9 *×* 9

Kaleidoscope, Recipe 8 other 8 *×* 8

Jigsaw 10 other

**Table 15** **The 15 Pro-Worlds test games.**

The

board size is in sites. *Answers* is the number of possible

answers of a game. The split follows the benchmark.

As table 14 shows, the lookahead matters where the steps differ in what they reveal. In MineSweeper, Mini-

Grid, FrozenLake and Sokoban, random steps lose most games, while the lookahead fails only in MineSweeper,

where every failure is a revealed mine. In contrast, every step in the Tabletop tasks splits the possible answers

in the same way, so the choice of step does not matter there. A lookahead of depth 1 gives the same result as

depth 2. With a perfect answerer, the teacher answers exactly when the posterior identifies the answer. The

posterior does so in every game of the five tasks with an answer action, except the 17 MineSweeper games

that end on a mine first. For comparison, a rule that answers at the first turn solves 18.0% of the 500 games

with an answer action. With a less reliable answerer, ˆ*ρ* lowers the value of answering, so the teacher asks for

more evidence before it answers, as section A shows.

## E Benchmarks in detail

HiddenGames is a mixture of seven tasks from different agent benchmarks. In each task,

**HiddenGames.**

the agent must find a hidden target from what it observes. MineSweeper (Wang et al., 2026a) hides the

mines of a small board. In MiniGrid KeyCorridor (Chevalier-Boisvert et al., 2023), the agent must find the

room that holds the key. In FrozenLake (Wang et al., 2025a), we hide the goal and the distant holes. In

Sokoban (Wang et al., 2025a), we hide the target square. The three Tabletop tasks are rendered scenes of

a table (Tao et al., 2025). The agent must find which button lights which lamp, which cup hides a named

object as in figure 1, or which block slides farther. After each action, the agent sees only two camera images.

The environment of every task knows the prior and the likelihood of each observation, so the teacher of

section 3.2 can compute the exact posterior. We train and test on all seven tasks, with a test split of 756

games whose seeds, maps and Tabletop colors are never seen in training.

We introduce Pro-Worlds, a benchmark that tests how visual agents gather, retain and

**Pro-Worlds.**

combine evidence before they commit to an answer. Each game hides one of a few answers, for example

which emotion a face shows or which fish a picture shows. The game draws its world as a grid of sites, each

a tile of 16 *×* 16 color cells. The agent sees one site at a time through a window, rendered as a 256 *×* 256

picture. We place the start window where the first view never decides the answer. At each turn, the agent

either moves the window by one site with ACTION: MOVE UP, DOWN, LEFT or RIGHT, or submits an

answer with ACTION: SUBMIT. A play allows at most 35 moves, and a move at the edge keeps the window

in place but still counts as one of them. A play ends with a submission, with a move made when no moves

are left, or after 43 turns. The prompt gives the rules of the game, the list of answers and every picture seen

so far with its position.

Because the engine knows every possible world of a game, it can compute the exact posterior over the worlds

consistent with every site seen so far, with the same prior weight for each answer. As in HiddenGames, a

submission is premature when the posterior of the top answer is below 0.95. Table 15 lists the 15 test games,

and we test on 20 plays of each game, 300 plays in all. The benchmark marks eight of these games, drawn

at random from the 15, as its training games, but no model in this paper trains on Pro-Worlds.

RoboQuest (Liu et al., 2026) consists of ten mobile manipulation tasks built around search,

**RoboQuest.**

inspection and interactive testing. In each task, such as finding the odd parcel by weighing, the agent must

gather information through physical interaction before it decides to finish. However, Liu *et al*. report that

agents often stop exploring too early (Liu et al., 2026). RoboQuest runs in a physics simulator of real kitchens.

Unlike in the other two benchmarks, its possible states cannot be listed and there is no exact posterior. Many

of its answers are also actions in the scene that do not come from a list of options. The belief lines of all agents

are therefore free text, such as Possible: blue water bottle may be in drawer 2 or another compartment.

We use RoboQuest to test whether what an agent learns from exact posteriors transfers to a task without

one. For this test, we use the text version of its decision-level setting, where the agent chooses high-level

actions and scripted helpers carry them out. We test on 50 games of each task, 500 games in all.

## F Results per task

Tables 16 to 24 break down the accuracy in table 1 by task for each model. With the standard budget, RLVB

or RLVB (EM) is best in 10 of the 21 HiddenGames tasks across the three models, 38 of the 45 Pro-Worlds

games, and 21 of the 30 RoboQuest tasks. Of the three methods in these tables with 150 moves, RLVB is

the best in 13 of the 21 HiddenGames tasks, 40 of the 45 Pro-Worlds games, and 24 of the 30 RoboQuest

tasks. With the standard budget and averaged over the three models, RLVB’s largest gains over Base on

HiddenGames are in the Tabletop tasks, with 50.8% on lamps and 34.6% on cups. On RoboQuest, its largest

gains are in the search tasks, with 40.2% on Search Room and 54.9% on Blackout Search.

Standard budget 150 moves

Task Base Base (w/ b.) SFT PPO GRPO PPO (b.+a.) RLVB (EM) Base (w/ b.) PPO (b.+a.) RLVB RLVB

**4.0** **5.3**

MineSweeper 2.3 0.3 0.3 0.7 0.7 3.3 0.0 2.0 1.3 **34.7** **35.3**

MiniGrid KeyCorridor 28.7 30.7 29.7 32.7 29.3 29.7 32.3 32.7 9.3 **54.4** **59.1**

FrozenLake 42.2 46.4 31.0 16.7 28.1 45.1 52.9 51.6 50.8 **32.0** **51.6**

Sokoban 24.5 30.2 23.7 28.4 24.0 31.3 27.9 45.6 45.8 **95.7** **92.0**

Tabletop lamps 20.3 67.0 31.7 1.0 53.3 78.7 86.3 75.7 82.3 **77.7** **88.7**

Tabletop cups 42.7 51.3 43.7 49.3 56.0 63.0 62.0 57.0 64.0 **55.3** **57.3**

Tabletop blocks 16.3 40.7 28.0 30.0 36.7 34.0 46.3 36.0 34.3

### 50.7 Overall

**48.5**

25.9 38.1 26.9 22.9 32.5 40.6 44.5 43.7 46.3

**Table 16 Accuracy (%) per task on HiddenGames, Qwen3.5-4B.** Each number is the mean over three test seeds.

Bold marks the best method in each row, separately for each budget. Base (w/ b.) denotes Base (w/ belief) and PPO

(b.+a.) denotes PPO (belief + action). SFT, PPO and GRPO are the action-only baselines. The *Overall* row pools

the 756 test games of all seven tasks.

Standard budget 150 moves

Task Base Base (w/ b.) SFT PPO GRPO PPO (b.+a.) RLVB (EM) Base (w/ b.) PPO (b.+a.) RLVB RLVB

**2.7** **6.3**

MineSweeper 2.3 1.7 0.7 0.3 2.3 0.7 0.7 2.7 1.7 **36.7** **37.0**

MiniGrid KeyCorridor 30.3 31.3 28.7 31.7 32.0 35.3 34.0 32.7 28.7 **49.7** **48.2**

FrozenLake 46.6 44.0 47.7 45.3 41.9 39.8 48.7 46.9 45.3 **26.0** **40.6** **40.6**

Sokoban 24.7 24.2 25.5 24.7 24.5 25.0 23.7 39.3 **47.3** **47.0**

Tabletop lamps 1.3 3.7 29.0 1.7 1.3 8.3 29.3 1.7 4.7 **70.3** **69.0**

Tabletop cups 34.0 31.0 59.3 45.0 34.3 30.3 66.3 26.3 28.3 **34.0** **32.7**

Tabletop blocks 29.7 33.0 19.0 24.0 31.0 33.0 29.0 31.3 28.7

### 39.9 Overall

**36.2**

25.0 25.0 30.6 26.5 25.0 25.9 32.9 27.1 27.2

**Table 17** **Accuracy (%) per task on HiddenGames, Qwen3-VL-4B.** Each number is the mean over three test

seeds. Bold marks the best method in each row, separately for each budget. Base (w/ b.) denotes Base (w/ belief)

and PPO (b.+a.) denotes PPO (belief + action). SFT, PPO and GRPO are the action-only baselines. The *Overall*

row pools the 756 test games of all seven tasks.

Standard budget 150 moves

Task Base Base (w/ b.) SFT PPO GRPO PPO (b.+a.) RLVB (EM) Base (w/ b.) PPO (b.+a.) RLVB RLVB

**2.0** **2.0** **1.0** **1.0**

MineSweeper 1.7 1.0 1.0 0.0 0.3 0.0 0.7 **34.3** **34.3** **34.7**

MiniGrid KeyCorridor 30.3 31.3 32.3 32.7 32.3 32.7 30.0 28.7 **44.5** **45.1**

FrozenLake 42.2 41.1 42.7 41.9 37.8 35.4 40.9 39.8 43.8 **25.0** **42.4**

Sokoban 20.1 24.0 20.8 22.1 21.4 23.4 24.2 40.6 39.6 **32.3** **38.3**

Tabletop lamps 1.3 1.7 5.7 1.0 0.3 1.3 21.3 1.3 4.3 **64.3** **60.7**

Tabletop cups 28.7 38.3 51.7 29.7 24.3 56.3 61.3 39.3 58.7 **32.3** **30.3**

Tabletop blocks 25.0 29.7 30.3 32.0 30.0 25.7 25.7 26.3 27.0

### 34.7 Overall

**31.1**

23.0 23.9 27.0 24.1 22.9 26.4 29.0 27.5 31.0

**Table 18** **Accuracy (%) per task on HiddenGames, Qwen3-VL-8B.** Each number is the mean over three test

seeds. Bold marks the best method in each row, separately for each budget. Base (w/ b.) denotes Base (w/ belief)

and PPO (b.+a.) denotes PPO (belief + action). SFT, PPO and GRPO are the action-only baselines. The *Overall*

row pools the 756 test games of all seven tasks.

Standard budget 150 moves

Task Base Base (w/ b.) SFT PPO GRPO PPO (b.+a.) RLVB (EM) Base (w/ b.) PPO (b.+a.) RLVB RLVB

**25.0** **25.0** **23.3**

Face 16.7 18.3 10.0 8.3 20.0 21.7 16.7 15.0 **36.7** **58.3**

Fish 13.3 20.0 8.3 1.7 11.7 23.3 23.3 33.3 36.7 **40.0** **63.3**

Turtle 28.3 5.0 16.7 6.7 31.7 33.3 30.0 38.3 45.0 **51.7** **85.0**

Balloon 28.3 33.3 11.7 5.0 10.0 45.0 43.3 36.7 83.3 **23.3** **33.3**

Rocket 16.7 16.7 13.3 16.7 13.3 18.3 15.0 25.0 30.0 **50.0** **78.3**

Sailboat 33.3 43.3 10.0 6.7 18.3 36.7 40.0 45.0 58.3 **48.3** **86.7**

Barn 13.3 21.7 16.7 8.3 13.3 35.0 43.3 38.3 56.7 **21.7** **21.7** **21.7** **51.7**

Lantern 20.0 13.3 13.3 13.3 20.0 15.0 28.3 **23.3** **35.0**

Jigsaw 6.7 8.3 6.7 5.0 6.7 6.7 8.3 10.0 10.0 **30.0** **30.0** **31.7** **31.7**

Kaleidoscope 18.3 21.7 20.0 25.0 25.0 25.0 20.0 **16.7** **16.7**

Bird 11.7 8.3 13.3 10.0 10.0 8.3 8.3 6.7 15.0 **35.0** **61.7**

Recipe 15.0 25.0 18.3 15.0 13.3 26.7 30.0 20.0 23.3 **50.0** **80.0**

Bell 33.3 35.0 16.7 15.0 25.0 48.3 36.7 31.7 63.3 **48.3** **50.0** **50.0**

Bee 35.0 31.7 28.3 16.7 21.7 46.7 46.7 26.7 **41.7** **60.0**

Candle 23.3 25.0 11.7 10.0 13.3 26.7 28.3 28.3 36.7

### 54.0 Overall

**32.1**

21.7 23.9 13.6 11.6 15.1 29.1 30.8 26.1 39.2

**Table 19 Accuracy (%) per task on Pro-Worlds, Qwen3.5-4B.** Each number is the mean over three test seeds. No

model in this paper trains on any Pro-Worlds game, including the eight games that the benchmark marks as training

games. Bold marks the best method in each row, separately for each budget. Base (w/ b.) denotes Base (w/ belief)

and PPO (b.+a.) denotes PPO (belief + action). SFT, PPO and GRPO are the action-only baselines.

Standard budget 150 moves

Task Base Base (w/ b.) SFT PPO GRPO PPO (b.+a.) RLVB (EM) Base (w/ b.) PPO (b.+a.) RLVB RLVB

**16.7** **18.3**

Face 15.0 11.7 11.7 10.0 13.3 13.3 11.7 16.7 13.3 **21.7** **10.0**

Fish 16.7 10.0 0.0 10.0 3.3 16.7 5.0 6.7 5.0 **40.0** **66.7**

Turtle 23.3 21.7 31.7 20.0 23.3 13.3 33.3 18.3 18.3 **40.0** **78.3**

Balloon 15.0 28.3 28.3 16.7 21.7 8.3 38.3 36.7 13.3 **40.0** **83.3**

Rocket 23.3 26.7 25.0 30.0 16.7 21.7 35.0 20.0 15.0 **26.7** **78.3**

Sailboat 21.7 25.0 23.3 13.3 13.3 18.3 20.0 26.7 21.7 **36.7** **65.0**

Barn 15.0 21.7 20.0 10.0 16.7 18.3 23.3 18.3 15.0 **30.0** **48.3**

Lantern 18.3 16.7 18.3 11.7 20.0 15.0 16.7 15.0 11.7 **8.3** **8.3** **8.3**

Jigsaw 6.7 6.7 6.7 3.3 5.0 5.0 5.0 6.7 **23.3** **23.3**

Kaleidoscope 10.0 15.0 16.7 20.0 15.0 20.0 18.3 21.7 15.0 **15.0** **15.0** **15.0** **16.7**

Bird 10.0 13.3 13.3 13.3 6.7 11.7 10.0 **28.3** **20.0**

Recipe 16.7 18.3 16.7 10.0 8.3 20.0 15.0 11.7 11.7 **68.3** **85.0**

Bell 18.3 33.3 30.0 25.0 16.7 25.0 50.0 23.3 18.3 **28.3** **40.0**

Bee 26.7 20.0 18.3 23.3 21.7 16.7 16.7 21.7 16.7 **36.7** **41.7**

Candle 10.0 18.3 20.0 13.3 8.3 15.0 28.3 16.7 8.3

### 44.6 Overall

**28.7**

17.1 19.7 19.4 14.4 15.1 15.1 23.1 18.3 14.0

**Table 20 Accuracy (%) per task on Pro-Worlds, Qwen3-VL-4B.** Each number is the mean over three test seeds.

No model in this paper trains on any Pro-Worlds game, including the eight games that the benchmark marks as

training games. Bold marks the best method in each row, separately for each budget. Base (w/ b.) denotes Base (w/

belief) and PPO (b.+a.) denotes PPO (belief + action). SFT, PPO and GRPO are the action-only baselines.

Standard budget 150 moves

Task Base Base (w/ b.) SFT PPO GRPO PPO (b.+a.) RLVB (EM) Base (w/ b.) PPO (b.+a.) RLVB RLVB

**28.3** **21.7**

Face 18.3 13.3 15.0 15.0 15.0 16.7 16.7 16.7 10.0 **15.0** **13.3**

Fish 5.0 11.7 5.0 8.3 5.0 13.3 5.0 10.0 10.0 **45.0** **45.0** **71.7**

Turtle 15.0 38.3 21.7 16.7 11.7 25.0 28.3 16.7 **40.0** **81.7**

Balloon 15.0 26.7 30.0 11.7 10.0 21.7 38.3 20.0 15.0 **40.0** **78.3**

Rocket 20.0 28.3 30.0 26.7 20.0 31.7 38.3 21.7 16.7 **38.3** **71.7**

Sailboat 8.3 25.0 15.0 15.0 15.0 21.7 31.7 23.3 6.7 **38.3** **60.0**

Barn 11.7 13.3 18.3 16.7 10.0 15.0 36.7 16.7 10.0 **31.7** **53.3**

Lantern 16.7 18.3 28.3 21.7 8.3 16.7 16.7 21.7 23.3 **26.7** **31.7**

Jigsaw 6.7 3.3 5.0 6.7 5.0 6.7 6.7 8.3 8.3 **33.3** **38.3**

Kaleidoscope 13.3 15.0 16.7 20.0 11.7 18.3 26.7 8.3 23.3 **25.0** **10.0**

Bird 10.0 16.7 15.0 11.7 5.0 8.3 5.0 8.3 3.3 **25.0** **23.3**

Recipe 5.0 15.0 11.7 10.0 10.0 5.0 18.3 11.7 10.0 **53.3** **90.0**

Bell 20.0 31.7 26.7 20.0 25.0 26.7 50.0 20.0 23.3 **43.3** **43.3** **73.3**

Bee 21.7 30.0 21.7 21.7 20.0 13.3 26.7 18.3 **55.0** **81.7**

Candle 21.7 20.0 30.0 33.3 25.0 16.7 35.0 23.3 21.7

### 53.1 Overall

**32.4**

13.9 20.4 19.3 17.0 14.4 16.9 29.9 17.7 14.7

**Table 21 Accuracy (%) per task on Pro-Worlds, Qwen3-VL-8B.** Each number is the mean over three test seeds.

No model in this paper trains on any Pro-Worlds game, including the eight games that the benchmark marks as

training games. Bold marks the best method in each row, separately for each budget. Base (w/ b.) denotes Base (w/

belief) and PPO (b.+a.) denotes PPO (belief + action). SFT, PPO and GRPO are the action-only baselines.

Standard budget 150 moves

Task Base Base (w/ b.) SFT PPO GRPO PPO (b.+a.) RLVB (EM) Base (w/ b.) PPO (b.+a.) RLVB RLVB

**44.0** **43.3**

Odd Parcel 22.7 24.0 18.0 8.0 22.7 28.7 39.3 25.3 38.0 **42.0** **45.3**

Painted Cubes 10.7 18.7 12.7 2.0 12.0 30.0 38.0 17.3 41.3 **58.7** **56.0**

Marked Mugs 33.3 36.0 37.3 25.3 34.7 41.3 47.3 39.3 54.0 **28.7** **69.3**

Unfamiliar Containers 10.0 9.3 5.3 0.0 4.7 16.7 10.0 10.7 27.3 **94.7** **93.3**

Search Room 60.0 64.7 70.7 4.0 62.0 73.3 80.7 66.7 83.3 **91.3** **88.7**

Blackout Search 55.3 54.0 54.7 2.0 47.3 64.7 78.0 56.0 80.7 **81.3** **88.0**

Locked Storage 70.7 66.7 61.3 14.7 62.0 75.3 74.0 72.0 80.0 **43.3** **57.3**

Puzzle Box 42.7 38.7 32.7 6.0 31.3 42.0 41.3 46.7 46.7 **8.0** **12.7**

Stamps 4.0 6.0 0.0 0.0 0.0 6.7 6.7 5.3 8.7 **98.7** **98.7**

Wobbly Stand 96.0 94.7 90.7 64.0 92.7 96.7 98.0 95.3 98.0

### 63.1 Overall

**57.1**

40.5 41.3 38.3 12.6 36.9 46.9 54.0 43.5 58.0

**Table 22 Accuracy (%) per task on RoboQuest, Qwen3.5-4B.** Each number is the mean over three test seeds.

Bold marks the best method in each row, separately for each budget. Base (w/ b.) denotes Base (w/ belief) and PPO

(b.+a.) denotes PPO (belief + action). SFT, PPO and GRPO are the action-only baselines.

Standard budget 150 moves

Task Base Base (w/ b.) SFT PPO GRPO PPO (b.+a.) RLVB (EM) Base (w/ b.) PPO (b.+a.) RLVB RLVB

**72.7** **75.3**

Odd Parcel 13.3 22.7 30.0 2.7 8.0 15.3 36.7 20.7 14.0 **45.3** **42.7**

Painted Cubes 3.3 3.3 8.0 0.0 2.7 10.0 11.3 6.0 8.0 **53.3** **54.0**

Marked Mugs 19.3 25.3 38.0 4.0 16.7 8.7 41.3 26.7 11.3 **40.0** **55.3**

Unfamiliar Containers 0.7 0.7 2.0 0.0 0.0 1.3 4.7 0.0 1.3 **89.3** **90.7**

Search Room 34.0 56.0 54.0 14.0 25.3 75.3 72.7 56.0 75.3 **82.7** **85.3**

Blackout Search 12.0 25.3 29.3 1.3 5.3 64.7 54.0 24.0 64.0 **83.3** **86.7**

Locked Storage 64.7 66.0 72.0 54.0 68.0 81.3 81.3 69.3 86.0 **43.3** **47.3**

Puzzle Box 32.7 38.7 17.3 33.3 11.3 33.3 24.7 39.3 34.7 **2.0** **2.0**

Stamps 0.7 0.7 0.7 0.7 0.7 1.3 0.7 1.3 0.0 **100.0** **100.0**

Wobbly Stand 98.0 98.0 94.0 98.7 90.0 96.0 98.7 96.7 94.7

### 63.9 Overall

**61.2**

27.9 33.7 34.5 20.9 22.8 38.7 42.6 34.0 39.0

**Table 23 Accuracy (%) per task on RoboQuest, Qwen3-VL-4B.** Each number is the mean over three test seeds.

Bold marks the best method in each row, separately for each budget. Base (w/ b.) denotes Base (w/ belief) and PPO

(b.+a.) denotes PPO (belief + action). SFT, PPO and GRPO are the action-only baselines.

Standard budget 150 moves

Task Base Base (w/ b.) SFT PPO GRPO PPO (b.+a.) RLVB (EM) Base (w/ b.) PPO (b.+a.) RLVB RLVB

**70.0** **73.3**

Odd Parcel 38.7 43.3 38.7 39.3 34.7 46.0 46.7 45.3 47.3 **53.3** **59.3**

Painted Cubes 10.0 14.0 17.3 14.0 13.3 30.7 26.7 14.7 32.0 **54.7** **53.3**

Marked Mugs 26.0 27.3 40.0 30.7 22.7 48.0 46.7 27.3 50.7 **40.0** **64.0**

Unfamiliar Containers 5.3 3.3 6.7 12.7 2.7 20.7 11.3 2.7 26.7 **87.3** **87.3**

Search Room 42.7 51.3 52.7 53.3 45.3 83.3 75.3 54.7 84.0 **88.7** **83.3**

Blackout Search 17.3 43.3 48.7 37.3 20.7 76.7 62.7 41.3 70.0 **90.7** **80.7**

Locked Storage 84.7 80.0 84.7 78.0 79.3 78.7 86.0 73.3 78.7 **55.3** **61.3**

Puzzle Box 48.0 51.3 48.0 44.7 51.3 40.7 36.0 42.7 42.7 **2.0** **2.7**

Stamps 1.3 0.7 0.7 0.7 1.3 0.7 0.7 0.7 1.3 **91.3** **94.0**

Wobbly Stand 80.7 83.3 87.3 83.3 80.7 87.3 84.7 85.3 78.7

### 65.5 Overall

**62.7**

35.5 39.8 42.5 40.7 35.1 51.4 46.9 39.0 51.4

**Table 24 Accuracy (%) per task on RoboQuest, Qwen3-VL-8B.** Each number is the mean over three test seeds.

Bold marks the best method in each row, separately for each budget. Base (w/ b.) denotes Base (w/ belief) and PPO

(b.+a.) denotes PPO (belief + action). SFT, PPO and GRPO are the action-only baselines.

G**The posterior teacher on every task**

Every task has its own teacher, which uses the posterior of that task. In Pro-Worlds, the teacher builds the

posterior of each game from its game engine. The value, lookahead and choice between answering and taking

a step are the same in all tasks. Table 25 gives the accuracy of each teacher when it plays alone with the

exact posterior and a perfect answerer, as in the reference row of table 1. As in table 14, the teacher fails

only in MineSweeper, where every failure is a revealed mine. RoboQuest has no exact posterior and so no

teacher.

*Pro-Worlds, 15 games × 20 test plays*

Game Acc. (%) Moves Game Acc. (%) Moves

*HiddenGames, 756 test games*

Task Accuracy (%) Steps

MineSweeper 83.0 11.0

MiniGrid KeyCorridor 100 8.3

FrozenLake 100 4.1

Sokoban 100 5.9

Tabletop lamps 100 3.5

Tabletop cups 100 2.2

Tabletop blocks 100 1.9

Face 100 14.2 Jigsaw 15.2

Kaleido 100 17.8 Bird 17.4

Fish 100 13.2 Recipe 14.6

Turtle 100 13.9 Balloon 12.4

Rocket 100 19.4 Bell 10.9

Bee 100 11.2 Candle 13.8

Sailboat 100 15.3 Barn 18.2

Lantern 12.3

All 97.8 5.2

All 14.7

**Table 25** \[Standard budget\] The posterior teacher alone on every test task, with the exact posterior and a perfect

answerer.

## H Settings of the RLVB runs

All methods share one configuration for each model, except for the reasoning cap.

**Shared configuration.**

Every test and every training run caps the reasoning at 8,192 tokens, except four baseline runs that cap the

reasoning at 16,384 tokens in training. These four runs are PPO (belief + action), GRPO (action-only) and

PPO (action-only) on Qwen3-VL-8B, and GRPO (action-only) on Qwen3-VL-4B. Each run samples with the

settings of table 26 and trains on one node with 8 GPUs, either H200 GPUs with 141 GB or A100 GPUs

with 80 GB.

Setting Value

KL weight *α*

Teacher temperature *τ* (nats) 0.1

Lookahead depth in Tabletop

Miss penalty *m* (nats)

Weight *η* of *S* + *W* 0.1

Reasonings *K*, decisions *M* per history 8, 4

Draws *J* per history

Acceptance ratio 1/20

Length reward *C* 4 RLVB, Qwen3.5-4B

Line verification margin (nats) 0.1

Histories per update *L*

Sample set: drawn / kept histories 300 / 200 RLVB, Qwen3-VL 1,200 / 800 RLVB, Qwen3.5-4B 240 / 160

Updates per phase *U*, total updates 25, 50 RLVB, Qwen3.5-4B 5, 50

KL limit *ε* (nats per token), probe turns 0.015, 32

Teacher action rate *ξ*0, decay *γ* 0.5, 0.93 RLVB, Qwen3.5-4B 0.5, 0.9856 10*−*5, 0.01

Learning rate, weight decay (AdamW)

LoRA rank 16

Sampling temperature, top-*p*, top-*k* 1.0, 0.95, 20

Presence penalty 1.5

Thinking budget (training and test, tokens) 8,192

Move cost *c*(1) MiniGrid, FrozenLake, Sokoban, Tabletop 0.98 MineSweeper 0.95 Mastermind (training only) 0.999

Setting SFT GRPO PPO

Trained tokens action all all 0*.*999*t·* ⊮\[correct\]

Reward – same 10*−*5 10*−*5 10*−*5

Learning rate

Weight decay 0.01 0.01

LoRA rank, alpha 16, 32 16, 32 16, 32 4 starts *×* 8

Per update 32 won games 32 episodes

KL loss – 0.01 –

Value function – – own LoRA

GAE *γ*, *λ* – – 1, 1

Value clip – – 0.5

**Table 27 Settings of the baselines.** “All” means the reason-

ing and the action. A dash denotes a setting that the method

does not use.

**Table 26** Settings of the reported RLVB runs. An

indented row that names RLVB replaces the value of

the plain row above it for RLVB on the named model.

The move cost *c*(1) is the time discount of one move

in equation (2).

I**The PPO (belief + action) baseline**

In PPO (belief + action), each turn consists of the reasoning, a belief block and an action, in this order. The

belief block is a list of bullet points inside \<belief\_state\> tags, and each bullet has a certainty word, such as

confirmed, probable or ruled out. The action is inside \<action\> tags. Each turn receives the input of the

other methods, namely the rules of the task, the actions and observations so far and the current observation,

together with the belief block of the previous turn. An LLM judge rewards the new belief block at every

turn.

A turn’s belief reward is *Rb* = *f* (*st* + *sc* + *d* + *o*)*/*4. Here *f* scores the format of the belief block by checking

the bullet count, the length, that no bullets repeat and that each bullet has a certainty word. The term *d* is

the entropy of the certainty words, and *o* is the outcome reward. The judge gives the other two terms, where

*st* measures whether the new belief block takes in the newest observation and *sc* measures whether the claims

of this belief block are true. To score *sc*, the judge checks these claims against a text description of the true

hidden state, and only the judge sees this description. The judge is DeepSeek V4.1 Flash at temperature 0,

without thinking. When a judge call fails, the term that the call scores receives the batch mean of this term.

We train the belief block tokens on *Rb*, normalized across the belief blocks of the batch, while we train the

reasoning and action tokens with PPO on the outcome reward 0*.*999*t·* ⊮\[correct\]. PPO uses a learned value

function and GAE (Schulman et al., 2016) with *γ* = *λ* = 1. Training uses LoRA with rank 16, alpha 32

and a learning rate of 10*−*5, and runs for 50 updates of 16 episodes each, with no warm start. The training

prompt gives the belief block rules together with a task-specific field list and a format example, while the

test prompt keeps these rules but drops the list and the example.

## J Settings of the baselines

Table 27 gives the settings of the trained baselines, which are all action-only. They train LoRA adapters

for 50 updates on the training split of HiddenGames, with the sampling settings and the thinking budget

of table 26. In training, GRPO and PPO on Qwen3-VL-8B and GRPO on Qwen3-VL-4B instead cap the

reasoning at 16,384 tokens (section H). GRPO and PPO train with verl (Sheng et al., 2025). SFT trains on

the teacher’s actions in the games that the teacher wins, where each action follows the reasoning that the

base model itself writes. The SFT learning rate follows a cosine schedule with 10 warm-up steps.

## K Why RLVB works: details

This section provides the details and additional tests underlying section 4.6. Tables 29 and 46 and figure 7

pool the three models, and the values of a step and the shares of best actions are pooled in the same way.

The other tables and figures give each model separately or name the model in the caption.

A step is a move on Pro-Worlds, a lift or press in the Tabletop tasks, or an action such as

**Measures.**

opening a drawer or weighing two parcels on RoboQuest. A step adds evidence when it changes the exact

posterior. On RoboQuest, a step adds evidence when it meets a new evidence requirement of the task, for

example when the agent sees a target object. On HiddenGames, these measures use the five tasks with an

answer, which are the three Tabletop tasks, MiniGrid and MineSweeper. On RoboQuest, requirements can

be counted in eight of the ten tasks, so we omit Stamps and Puzzle Box from these measures. The *chance of*

*a correct answer* is the top answer’s exact posterior, which is the accuracy of an agent that reads its evidence

without error.

On RoboQuest, belief lines are free text and the task has no

**Reading the belief lines on RoboQuest.**

posterior, so we read the lines with language models. We use every belief line in the test episodes of Base

(w/ belief) and RLVB with 150 moves, on the 366 of 400 instances that at least one of the two agents solves.

These are 65,860 lines from the three models and three test seeds. Language-model readers judge each line

against a winning episode trace for the same instance, without seeing which agent wrote the line. For each

line, they record whether it names a single answer or leaves part of the answer open, and whether it keeps

the true answer. When the agent submits at that turn, they also record whether the submission gives the

answer the line names. To check these labels, a second reader labels 2,759 of the lines. Its labels agree with

the first labels on 2,735 lines for naming a single answer, on 2,709 for keeping the true answer, and on 2,750

for whether the submission gives the named answer.

**K.1 The evidence at the answer**

Figure 10 repeats figure 5 for each of the three models.

**The evidence at the answer for each model.**

Across every model and benchmark, RLVB gives fewer answers at low evidence levels and more answers with

sufficient evidence than Base (w/ belief). Table 28 reports the split from equation (11) for RLVB and PPO

(belief + action) on each model, with 95% intervals from a bootstrap over the test games. For RLVB, the part

from answering with more evidence is positive on every model and benchmark. In contrast, the part from

accuracy at the same evidence is negative or not different from zero in HiddenGames and on Pro-Worlds. It

is most negative in HiddenGames on the two Qwen3-VL models (*−*8*.*1 and *−*7*.*7%). These negative values

come from the Tabletop tasks, where after training these two models are correct in 53.8 and 54.4% of their

answers with sufficient evidence, against 77.8 and 79.2% for Base (w/ belief). On RoboQuest, the part from

accuracy at the same evidence is small and positive with Qwen3.5-4B and Qwen3-VL-4B (+2*.*0 and +2*.*9%).

For PPO (belief + action), the part from accuracy at the same evidence is positive on RoboQuest, at +3*.*2%

over the three models.

Answers with sufficient evidence are correct more often, but this

**Answers with sufficient evidence.**

might be only because they come from easier games. Table 29 tests this by comparing the two kinds of

answers within the same test game. For each model, it uses the games that have both kinds of answers across

all methods and test episodes. This leaves out most MiniGrid and MineSweeper games, because no method

Accuracy Gain of RLVB over Base (w/ belief) Gain of PPO (belief + action) over Base (w/ belief)

Benchmark Model Base (w/ belief) RLVB more evidence same evidence more evidence same evidence

39.5 +21*.*5 \[+19.8, +23.2\] *−*8*.*6 \[*−*10.5, *−*6.8\] +0*.*3 \[*−*0.9, +1.5\] +2*.*6 \[+1.8, +3.4\]

HiddenGames All three models 26.6 *−*3*.*0 \[*−*5.6, *−*0.2\] *−*0*.*9 \[*−*3.1, +1.1\] +11*.*6 \[+8.4, +14.7\] +3*.*5 \[+1.5, +5.3\] Qwen3.5-4B 41.2 49.7 37.6 +26*.*7 \[+22.1, +31.4\] *−*8*.*1 \[*−*13.2, *−*2.6\] *−*0*.*2 \[*−*0.8, +0.4\] +0*.*4 \[*−*1.6, +1.9\] Qwen3-VL-4B 18.9 31.1 +19*.*2 \[+16.2, +21.9\] *−*7*.*7 \[*−*10.7, *−*5.0\] +1*.*9 \[*−*0.3, +4.1\] +4*.*3 \[+2.5, +5.8\] Qwen3-VL-8B 19.6

*−*5*.*0 \[*−*8.6, *−*1.3\] *−*1*.*1 \[*−*3.2, +0.8\] 50.6 +34*.*8 \[+31.5, +37.9\] +3*.*1 \[+2.1, +4.0\]

Pro-Worlds All three models 20.7 *−*1*.*1 \[*−*5.9, +4.5\] +12*.*7 \[+10.4, +15.1\] +0*.*4 \[*−*3.7, +3.9\] 54.0 +29*.*0 \[+24.2, +33.3\] Qwen3.5-4B 26.1 44.6 +33*.*0 \[+28.7, +37.9\] *−*6*.*8 \[*−*12.0, *−*2.2\] *−*2*.*3 \[*−*3.8, *−*1.1\] *−*2*.*1 \[*−*5.6, +0.7\] Qwen3-VL-4B 18.3 +0*.*0 \[*−*4.9, +5.6\] *−*1*.*2 \[*−*1.9, *−*0.5\] *−*1*.*8 \[*−*5.0, +1.5\] 53.1 +35*.*4 \[+30.7, +39.7\] Qwen3-VL-8B 17.7

72.8 +28*.*0 \[+26.1, +30.1\] +2*.*0 \[+0.6, +3.3\] +10*.*2 \[+8.5, +11.8\] +3*.*2 \[+2.0, +4.4\]

RoboQuest All three models 42.8 +1*.*0 \[*−*1.0, +2.6\] 70.6 +20*.*8 \[+17.7, +23.8\] +2*.*0 \[+0.1, +3.8\] +16*.*3 \[+13.5, +18.8\] Qwen3.5-4B 47.8 +1*.*7 \[*−*1.9, +4.4\] 73.7 +33*.*4 \[+29.7, +36.3\] +2*.*9 \[+0.7, +5.3\] +5*.*3 \[+3.3, +7.3\] Qwen3-VL-4B 37.4 +0*.*8 \[*−*1.8, +3.2\] 74.1 +30*.*2 \[+26.5, +33.4\] +12*.*2 \[+9.5, +15.0\] +3*.*6 \[+1.5, +5.5\] Qwen3-VL-8B 43.1

**Table 28** Accuracy gain over Base (w/ belief), split by equation (11). *More evidence*: the part from answering with

more evidence. *Same evidence*: the part from accuracy at the same evidence. The gain is the sum of the two parts.

Brackets show 95% intervals from a bootstrap over the test games. Evidence levels follow figure 5. An episode without

an answer is counted as wrong. When only one of the two methods answers at an evidence level, we use that method’s

accuracy for both methods at that level, so this level falls in the part from more evidence. HiddenGames: the five

tasks with an answer. RoboQuest: the eight tasks whose requirements can be counted.

reaches sufficient evidence in them. Within the same game, answers with sufficient evidence are correct 49.9

to 79.0% more often than answers with insufficient evidence. This also holds for the episodes of Base (w/

belief) alone and for RLVB’s episodes alone. The lower part of table 29 then counts how often each agent

gives a correct answer with sufficient evidence, as a share of all episodes. RLVB’s share is 2.4 times the share

of Base (w/ belief) on HiddenGames, 24 times on Pro-Worlds, and 1.8 times on RoboQuest.

HiddenGames Pro-Worlds RoboQuest

*Accuracy within the same game (%)* Sufficient evidence 64.5 72.3 89.7 Insufficient evidence 13.4 22.4 10.7 +51*.*0 +49*.*9 +79*.*0 Difference 95% interval \[47.9, 54.1\] \[46.7, 52.9\] \[76.9, 81.2\] +58*.*1 +54*.*4 +71*.*0 Difference, Base (w/ belief) only +63*.*7 +34*.*9 +84*.*6 Difference, RLVB only Games 883 of 1,486 667 of 900 860 of 1,200

*Correct answers with sufficient evidence (% of episodes)* Base (w/ belief) 14.3 1.6 39.2 34.5 36.9 71.6 RLVB 2.4*×* 24*×* 1.8*×* RLVB/ Base (w/ belief)

**Table 29 Answers with sufficient evidence.** Upper part: accuracy of answers given with sufficient evidence and

with insufficient evidence within the same test game. *Games*: test games that have both kinds of answers across one

model’s episodes from Base (w/ belief), PPO (belief + action), and RLVB. The 95% interval comes from a bootstrap

over these games. *Base (w/ belief) only* and RLVB *only* use one method’s episodes. Lower part: the share of all

episodes (%) with a correct answer given with sufficient evidence, and RLVB’s share divided by the share for Base (w/

belief). HiddenGames covers the five tasks with an answer, and RoboQuest covers the eight tasks where requirements

can be counted. Results are pooled across the three models and the three test seeds.

**K.2 When the agents commit**

Figure 11 shows the turn at which the agent commits in each episode, relative to the first turn with sufficient

evidence. In this figure, an action that the game rejects is not counted as a step. On Qwen3-VL-4B, RLVB

commits within one step of the first turn with sufficient evidence in 47% of HiddenGames episodes and 69%

of RoboQuest episodes. For Base (w/ belief), these shares are 3% and 39%.

## HiddenGames

## Pro-Worlds

Base (w/ belief)

PPO (belief + action)

RLVB

correct answers

wrong answers

80

no

answer

0-20 20-40 50 sufficient

no

answer

0-20 20-40 50 sufficient

Evidence at the answer (posterior of the top answer, %)

Evidence at the answer (posterior of the top answer, %)

## RoboQuest

no

answer

0-20 20-40 40-60 60-80 80-95 sufficient

Evidence at the answer (requirements met, %)

**Figure 10** Evidence when each model answers. Each bar shows the share of episodes answered at that evidence level,

and its solid part shows correct answers. The shaded level marks sufficient evidence. RoboQuest: the eight tasks

whose requirements can be counted.

## HiddenGames

## RoboQuest

Base (w/ belief)

PPO (b + a)

RLVB

## Pro-Worlds

Share of episodes (%)

commits before the evidence is sufficient commits within one step of it commits later never commits

**Figure 11 When the agent commits** (Qwen3-VL-4B). Each episode is placed according to the turn on which the

agent commits, relative to the first turn with sufficient evidence. *Within one step*: the agent commits on the first

turn with sufficient evidence or after one further step.

Moves Reach Moves after, Within

Model per play sufficient mean / median one move

Qwen3.5-4B 70.7 4.2 / 2

Qwen3-VL-4B 70.3 8.2 / 4

Qwen3-VL-8B 88.1 11.9 / 5

**Table 30 When RLVB stops on Pro-Worlds.** 900 plays per model, pooled over the three test seeds. *Reach sufficient*:

share of plays (%) in which the exact posterior puts at least 0.95 on one answer. *Moves after*: moves taken from the

first turn with sufficient evidence until the answer, over the plays that reach sufficient evidence and answer. *Within*

*one move*: share of these plays (%) that answer within one move. For comparison, with 150 moves the posterior

teacher needs 18.5 moves on average (table 43).

With 150 moves on Pro-Worlds, table 30 counts the moves that RLVB takes

**Stopping on Pro-Worlds.**

after the evidence first becomes sufficient. In the plays that reach sufficient evidence and answer, RLVB

answers a median of two to five moves later, and it answers within one move in 25 to 49% of these plays.

For each model, table 31 compares

**Steps, useful steps and sufficient evidence for every method.**

Base (w/ belief), PPO (belief + action) and RLVB, the three methods that section 4.6 tests with 150 moves.

The table reports the steps per episode, the share of steps that add evidence and the share of episodes

reaching sufficient evidence. It also reports the share of turns on which the agent answers.

Steps, useful steps and sufficient evidence Answers at a turn (%)

Tabletop MiniGrid, MineSweeper Pro-Worlds RoboQuest Tabletop RoboQuest

Suff. Steps Useful Suff. Steps Useful Suff. Not suff.*↓*Suff.*↑*Not suff.*↓*Suff.*↑*

Method Steps Useful Suff. Steps Useful

**Qwen3.5-4B** Base (w/ belief) 1.8 1.9 19.9 7.0 PPO (belief + action) 1.8 3.9 30.2 8.7 3.0 125.5 70.7 10.4 RLVB

**Qwen3-VL-4B** Base (w/ belief) 0.2 1.5 9.3 4.8 PPO (belief + action) 0.2 1.6 3.7 5.4 3.0 24.1 70.3 10.9 RLVB

**Qwen3-VL-8B** Base (w/ belief) 0.6 1.2 10.2 6.0 PPO (belief + action) 0.9 1.8 7.6 8.3 2.7 63.7 88.1 12.8 RLVB

**Table 31** Work, useful work, and the decision to commit. *Steps*: steps per episode. *Useful*: share of steps that add

evidence (%). *Suff.*: share of episodes reaching sufficient evidence (%). *Answers at a turn*: share of turns on which the

agent answers, reported separately for turns without sufficient evidence and turns with sufficient evidence. A perfect

decision yields 0 and 100. RoboQuest covers the eight tasks where evidence can be counted.

With the standard budget, table 32 summarizes the episodes that end

**Episodes without an answer.**

without an answer. These episodes have two kinds of failure. In the first kind, the model does not answer

even though its evidence is sufficient. Every unanswered episode on the Tabletop tasks is of this kind (5 of

5 for RLVB and 63 of 63 for the on-policy variant). In the second kind, the steps do not bring the needed

evidence. Almost every unanswered episode in MiniGrid and MineSweeper is of this kind (1 of 83 and 1 of

186 have sufficient evidence). On RoboQuest, an unanswered episode counts as having sufficient evidence

when forcing an answer at its last turn solves it. This forced answer solves 3 of 38 of these episodes for RLVB

and 21 of 98 for the on-policy variant. The on-policy variant shows both failures more often than RLVB.

With 150 moves, when RLVB takes a step after its belief

**The step after the first single-answer line.**

line first names a single answer, this extra step most often tests the named answer. On Qwen3-VL-4B, RLVB

lifts the named cup in 36 of 36 such steps on cups. On lamps, it presses the last button in 89 of 104 such

steps, after its belief line has already inferred which lamp this button controls. After this step, its belief line

names the same answer in 70% of cases, and RLVB commits on the next turn in 73%. When the belief line

before this step is wrong, the step rarely corrects it, because the next line names the same wrong answer in

64% of cases.

On-policy variant

RLVB

No Evidence Evidence not No Evidence Evidence not

Tasks (episodes) answer sufficient sufficient answer sufficient sufficient

HiddenGames (500) 6 (7%) 82 (93%) 64 (26%) 185 (74%) Tabletop (300) 5 (100%) 0 (0%) 63 (100%) 0 (0%) MiniGrid and MineSweeper (200) 1 (1%) 82 (99%) 1 (1%) 185 (99%)

Pro-Worlds (300) 1 (4%) 22 (96%)

RoboQuest (500) 3 (8%) 35 (92%) 21 (21%) 77 (79%) Puzzle Box (50) 3 (30%) 7 (70%) 19 (49%) 20 (51%) Stamps (50) 0 (0%) 23 (100%) 1 (2%) 47 (98%)

**Table 32** \[Standard budget\] Episodes ending without an answer (Qwen3-VL-4B). *No answer*: total number of such

episodes. *Evidence sufficient*: number and share of these episodes in which the model had sufficient evidence yet still

did not answer. *Evidence not sufficient*: number of these episodes that ended before sufficient evidence was reached.

HiddenGames covers the five tasks with an answer, and RoboQuest covers all ten tasks. Because evidence cannot be

counted in Stamps and Puzzle Box, we treat a RoboQuest episode as having sufficient evidence when a forced answer

at its last turn solves it. The paragraph on a forced answer at the last turn describes how we force this answer.

Table 33 follows each episode from the first turn on

**After a line that names one answer too early.**

which the belief line names a single answer while the evidence is insufficient. Base (w/ belief) nearly always

commits on this turn on the Tabletop tasks and mostly does so on Pro-Worlds. RLVB commits on this turn

less often. When it keeps working, it reaches sufficient evidence before its answer in almost all such episodes

on the Tabletop tasks and in 21 to 37% on Pro-Worlds. On the Tabletop tasks, the answer that such a line

names is almost always wrong, and the further steps raise the accuracy of these episodes from 1 to 8% to 8

to 40%.

Tabletop tasks Pro-Worlds

Model Agent Ep. Commit Suff. Acc. line Acc. Ep. Commit Suff. Acc. line Acc.

Qwen3.5-4B Base 29.1 96.6 44.4 8.0 9.5 38.3 80.9 7.6 21.2 20.3 5.6 56.0 100.0 8.0 40.0 61.2 27.9 37.3 31.0 41.9 RLVB

Qwen3-VL-4B Base 33.8 98.7 50.0 4.3 4.3 7.2 70.8 0.0 7.7 7.7 10.9 74.5 100.0 2.0 10.2 57.7 25.4 20.9 21.6 28.1 RLVB

Qwen3-VL-8B Base 57.8 100.0 – 4.2 4.2 10.7 80.2 0.0 18.8 17.7

28.0 81.0 97.9 0.8 8.3 48.4 28.2 36.7 30.7 38.1

RLVB

**Table 33 After a belief line that names one answer too early**, with 150 moves, pooled over three test seeds. *Ep.*:

share of episodes with a turn on which the belief line names a single answer while the evidence is insufficient (%).

From the first such turn: *Commit*: share of these episodes in which the agent commits on that turn (%). *Suff.*: of

the episodes in which the agent keeps working, the share answered with sufficient evidence (%). *Acc. line*: accuracy

if the agent had answered with the line’s answer on that turn (%). *Acc.*: actual accuracy of these episodes (%). Base

denotes Base (w/ belief). A dash marks a cell with no such episode.

Table 36 reports the 95% intervals for the differences in table 6.

**Intervals and commits by belief line.**

For all task groups, table 34 reports the commit rates by belief line and evidence. As on the Tabletop tasks,

RLVB commits less often than Base (w/ belief) in the other task groups when its belief line names a single

answer while several remain. It commits on 1.7 to 20.1% of these turns, while Base (w/ belief) commits on

63.5 to 96.8% of them.

Table 34 counts turns. Table 35 counts answers instead, and

**Answers against an open belief line.**

gives the share of answers given while moves remain, the evidence is insufficient and the belief line still names

several answers. A small rate per turn adds up over many turns. On MiniGrid and MineSweeper, RLVB plays

many more turns and gives fewer answers, so its rare commits on such turns still make up 13 to 17% of its

answers on Qwen3.5-4B and Qwen3-VL-4B.

Insufficient evidence Sufficient evidence

Tasks Model Agent Several answers One answer Several answers The right answer A wrong answer

Tabletop Qwen3.5-4B Base 7.5 \[6.2, 9.0\] 96.6 \[94.4, 98.8\] 71.4 \[61.8, 81.2\] 99.5 \[98.8, 100.0\] 100.0 \[100.0, 100.0\] 0.9 \[0.5, 1.4\] 56.0 \[43.1, 69.1\] 26.5 \[21.9, 31.7\] 84.6 \[82.0, 87.2\] 49.7 \[42.5, 57.1\] RLVB Qwen3-VL-4B Base 78.8 \[74.7, 82.9\] 98.7 \[97.2, 99.7\] – 100.0 \[100.0, 100.0\] – 1.0 \[0.6, 1.4\] 73.7 \[63.2, 82.9\] 4.5 \[3.2, 6.2\] 73.2 \[69.1, 77.6\] 60.9 \[56.4, 65.6\] RLVB Qwen3-VL-8B Base 26.2 \[22.7, 29.5\] 100.0 \[100.0, 100.0\] 60.9 \[46.6, 78.4\] 100.0 \[100.0, 100.0\] 100.0 \[100.0, 100.0\] 0.1 \[0.0, 0.3\] 80.7 \[74.5, 86.3\] 0.5 \[0.3, 0.9\] 76.3 \[71.4, 80.8\] 59.5 \[53.3, 66.1\] RLVB

MiniGrid, MineSweeper Qwen3.5-4B Base 15.4 \[13.0, 18.3\] 86.0 \[81.3, 89.9\] – – – 0.0 \[0.0, 0.0\] 1.7 \[1.3, 2.2\] 1.0 \[0.0, 2.6\] 6.9 \[0.0, 20.0\] 8.3 \[0.0, 33.3\] RLVB Qwen3-VL-4B Base 28.5 \[24.7, 33.0\] 96.8 \[93.8, 99.4\] – – – 0.8 \[0.7, 1.0\] 15.4 \[12.7, 18.9\] 8.0 \[2.8, 19.2\] 58.3 \[41.9, 81.0\] – RLVB Qwen3-VL-8B Base 22.7 \[19.1, 26.7\] 93.5 \[90.2, 96.8\] – – – 0.1 \[0.1, 0.2\] 11.1 \[8.7, 14.2\] – – – RLVB

Pro-Worlds Qwen3.5-4B Base 2.9 \[2.7, 3.1\] 79.0 \[74.0, 84.1\] – 93.3 \[86.5, 100.0\] – 0.1 \[0.0, 0.1\] 19.4 \[16.3, 22.6\] 0.1 \[0.0, 0.4\] 56.2 \[50.5, 62.5\] 37.0 \[31.2, 43.9\] RLVB Qwen3-VL-4B Base 9.1 \[8.6, 9.7\] 63.5 \[50.0, 77.2\] – – – 0.2 \[0.1, 0.2\] 20.1 \[17.4, 23.6\] 0.6 \[0.3, 0.9\] 35.8 \[32.6, 39.8\] 29.0 \[24.1, 34.8\] RLVB Qwen3-VL-8B Base 8.0 \[7.6, 8.5\] 82.3 \[76.6, 87.9\] – – – 0.2 \[0.2, 0.2\] 18.1 \[15.0, 21.8\] 0.4 \[0.2, 0.6\] 23.9 \[21.4, 26.7\] 22.0 \[17.3, 28.1\] RLVB

**Table 34** Share of turns (%) on which the agent commits, grouped by what its belief line names and whether the

evidence is sufficient. Brackets show 95% bootstrap intervals over the test games. A turn with an action that the

game rejects is counted as a turn without a commit. Base denotes Base (w/ belief). *The right answer*: the belief line

names only the identified answer. *A wrong answer*: the belief line names only a different answer. A dash marks cells

with fewer than 20 such turns. Turns are excluded when the belief line is unreadable or names none of the answers

the game allows.

Tabletop tasks MiniGrid, MineSweeper Pro-Worlds

Model Base Base Base RLVB RLVB RLVB

Qwen3.5-4B 14.5 2.1 28.2 13.2 58.6 1.3

Qwen3-VL-4B 61.2 2.3 49.5 16.6 93.7 1.7

Qwen3-VL-8B 21.5 0.2 32.0 2.0 89.1 0.8

**Table 35 Answers against an open belief line**, with 150 moves, pooled over three test seeds. Share of answers (%)

given while moves remain, the evidence is insufficient and the belief line still names several answers. Answers with an

unreadable line are left out. Base denotes Base (w/ belief).

Exact line (%) Single answer (%) RLVB *−*Base RLVB *−*Base

Tasks Model

*−*7*.*4 \[*−*10.9, *−*3.5\] *−*11*.*6 \[*−*13.5, *−*10.0\]

Tabletop Qwen3.5-4B Qwen3-VL-4B +42*.*5 \[+38.5, +46.5\] *−*27*.*0 \[*−*31.2, *−*23.1\] Qwen3-VL-8B +29*.*5 \[+25.8, +33.6\] *−*25*.*8 \[*−*29.6, *−*21.7\]

+28*.*2 \[+23.8, +32.8\] *−*25*.*3 \[*−*29.5, *−*21.2\]

MiniGrid, MineSweeper Qwen3.5-4B +2*.*2 \[*−*2.6, +7.2\] *−*8*.*1 \[*−*11.3, *−*4.7\] Qwen3-VL-4B *−*11*.*7 \[*−*15.5, *−*8.3\] +6*.*6 \[+1.7, +11.2\] Qwen3-VL-8B

*−*3*.*8 \[*−*5.8, *−*2.0\] *−*5*.*7 \[*−*7.0, *−*4.5\]

Pro-Worlds Qwen3.5-4B +2*.*1 \[*−*0.0, +4.4\] *−*0*.*1 \[*−*1.0, +0.7\] Qwen3-VL-4B *−*2*.*1 \[*−*3.1, *−*1.1\] +6*.*6 \[+4.0, +9.2\] Qwen3-VL-8B

**Table 36**

Differences in the reading of the belief line between RLVB and Base (w/ belief), for the values of table 6.

*Exact line*: the belief line names exactly the answers still possible. *Single answer*: the belief line names a single answer

while several remain. As in table 6, the two shares are measured at states that Base (w/ belief) and RLVB both reach

while several answers remain. Every state is weighted equally. Brackets show 95% bootstrap intervals over the test

games.

We also examine the belief line in three further tables. Table 37 compares the belief lines after the same

number of steps instead of at the same states. Table 38 reports how well the belief line separates turns with

sufficient evidence from turns where several answers remain. Table 39 evaluates the belief line across all turns.

Over all turns, the belief line of RLVB is less exact than that of Base (w/ belief) in the Tabletop tasks and

on Pro-Worlds. This is because RLVB spends many turns in later states that Base (w/ belief) rarely reaches.

Steps before the belief line

Tasks Model 4 or more

*(a) Evidence leaves several answers: belief lines naming a single answer (%), Base /* RLVB

Tabletop Qwen3.5-4B 7.4 / 0.1 26.0 / 4.0 10.3 / 4.1 5.9 / 1.2 0.0 / n/a Qwen3-VL-4B 31.2 / 0.7 25.7 / 9.6 n/a / 3.4 n/a / 5.0 n/a / n/a Qwen3-VL-8B 34.2 / 0.2 62.5 / 31.1 22.2 / 6.8 n/a / 3.9 n/a / n/a

MiniGrid, MineSweeper Qwen3.5-4B 47.2 / 1.3 35.5 / 6.6 20.4 / 7.5 17.6 / 5.7 7.3 / 8.0 Qwen3-VL-4B 30.9 / 3.3 17.9 / 11.6 2.9 / 10.6 6.0 / 9.8 3.2 / 11.3 Qwen3-VL-8B 17.1 / 1.0 49.6 / 16.2 10.1 / 14.0 8.3 / 13.7 7.3 / 8.9

Pro-Worlds Qwen3.5-4B 1.2 / 0.3 1.7 / 0.3 1.6 / 0.7 2.3 / 0.2 2.2 / 3.2 Qwen3-VL-4B 0.6 / 0.2 1.2 / 1.0 1.5 / 1.1 1.2 / 0.9 0.8 / 3.4 Qwen3-VL-8B 1.3 / 0.0 1.1 / 0.0 1.9 / 0.1 1.8 / 0.1 0.9 / 2.1

*(b) Evidence identifies the answer: single answers that are right (%), Base /* RLVB

Tabletop Qwen3.5-4B n/a 99.1 / 98.2 87.0 / 67.6 95.3 / 77.8 95.9 / 76.2 Qwen3-VL-4B n/a 100.0 / 98.2 n/a / 62.1 n/a / 55.6 n/a / 33.9 Qwen3-VL-8B n/a 98.9 / 99.0 72.7 / 62.2 n/a / 56.0 n/a / 34.4

**Table 37** **The belief line after the same number of steps.** (a) Turns on which the evidence still leaves several

answers. (b) Turns with sufficient evidence on which the belief line names a single answer, restricted to the Tabletop

tasks because Base (w/ belief) rarely reaches sufficient evidence elsewhere. In part (b), column 0 is n/a because the

evidence is never sufficient before the first step. Cells with fewer than 20 belief lines are marked n/a. Base denotes

Base (w/ belief). Unreadable belief lines are excluded.

Single answer (%)

Model Agent Several remain Sufficient Separation

Qwen3.5-4B Base 13.5 82.8 3.43 \[3.11, 3.78\] 2.2 44.1 3.54 \[3.25, 3.88\] RLVB

Qwen3-VL-4B Base 30.6 66.7 1.51 \[0.80, 2.31\]

4.5 27.1 2.07 \[1.76, 2.44\]

RLVB

Qwen3-VL-8B Base 41.3 77.1 1.56 \[1.18, 2.03\] 11.9 30.8 1.19 \[0.84, 1.58\] RLVB

**Table 38** **How well the belief line tells whether the evidence is sufficient**, Tabletop tasks, all turns. *Single*

*answer*: share of belief lines naming a single answer, reported for turns where several answers remain and for turns

with sufficient evidence. *Separation*: difference between the two shares on the log-odds scale, with 95% bootstrap

intervals over the test games. Base denotes Base (w/ belief). Unreadable belief lines are excluded.

Table 40 examines what the belief line states when agents fail. An early commit is a commit with insufficient

evidence. On the Tabletop tasks, 36 to 73% of the early commits by Base (w/ belief) occur with an overcon-

fident belief line, which names a single answer. In HiddenGames, most early commits by RLVB occur with

an overconfident belief line. On Pro-Worlds, most early commits by Base (w/ belief) come with a belief line

that still names several answers. On Pro-Worlds, most early commits by RLVB with a belief line that names

several answers happen at the limit of 150 moves. For the three models, this holds in 24 of 35, 93 of 108, and

148 of 155 cases, while none of these early commits by Base (w/ belief) happen at this limit. Among wrong

answers given with sufficient evidence, the belief line excludes the true answer in 66 to 100% of cases across

every agent and model with ten or more such answers. None of these wrong answers goes against a correct

belief line (i.e., a line that names only the true answer).

At every turn, we compute the posterior teacher’s action

**Following the belief line or the posterior.**

twice, once from the exact posterior and once from the belief line. In the second case, we read the belief line

Several *→*single (%) Single *→*several (%)

Exact line (%)

Tasks Model Base Base Base RLVB RLVB RLVB

Tabletop Qwen3.5-4B 74.4 53.6 13.5 2.2 17.2 55.9 Qwen3-VL-4B 49.5 37.8 30.6 4.5 33.3 72.9 Qwen3-VL-8B 53.6 35.1 41.3 11.9 22.9 69.2

MiniGrid, MineSweeper Qwen3.5-4B 21.2 69.1 21.2 8.0 n/a 77.0 Qwen3-VL-4B 46.3 25.0 13.6 11.1 n/a 34.5 Qwen3-VL-8B 42.6 23.2 20.9 9.0 n/a n/a

Pro-Worlds Qwen3.5-4B 82.5 57.7 2.1 3.0 5.6 59.8 Qwen3-VL-4B 80.2 57.5 0.9 3.3 n/a 69.2 Qwen3-VL-8B 81.4 59.3 1.1 2.0 n/a 68.2

**Table 39 The belief line against the evidence, over all turns**. *Exact line*: share of all turns on which the belief line

names exactly the answers still possible, counting unreadable lines as not exact. *Several →single*: share of turns with

insufficient evidence on which the belief line names a single answer. *Single →several*: share of turns with sufficient

evidence on which the belief line still names several answers. *Several →single* and *Single →several* are computed

over turns with a readable belief line. Base denotes Base (w/ belief). Cells with fewer than 20 belief lines are marked

as n/a.

Early commits with an Wrong with sufficient evidence, Answer against overconfident line (%) line excludes the true answer a correct line

Tasks Model Base Base RLVB RLVB RLVB

Tabletop Qwen3.5-4B 67 (386) 60 (47) 29 of 44 97 of 141 Qwen3-VL-4B 36 (847) 78 (94) 8 of 10 356 of 372 Qwen3-VL-8B 73 (713) 99 (207) 32 of 38 311 of 316

MiniGrid, MineSweeper Qwen3.5-4B 53 (488) 79 (122) 2 of 2 3 of 5 Qwen3-VL-4B 32 (473) 64 (425) – 13 of 14 Qwen3-VL-8B 48 (453) 90 (339) – –

Pro-Worlds Qwen3.5-4B 37 (848) 91 (401) 6 of 6 120 of 120 Qwen3-VL-4B 6 (900) 78 (512) – 93 of 95 Qwen3-VL-8B 10 (899) 63 (436) – 99 of 100

**Table 40** What the belief line reports when the agents fail. Base denotes Base (w/ belief). *Early commits with an*

*overconfident line*: share of commits with insufficient evidence in which the belief line names a single answer, with the

number of these commits in parentheses. *Wrong with sufficient evidence*: wrong answers given with sufficient evidence

in which the belief line excludes the true answer. *Answer against a correct line*: wrong answers in which the belief

line names only the true answer. –: no such answers.

as the set of answers it names. We exclude MineSweeper turns where the belief line names a mine set that

has already been ruled out, because we cannot read such a line as a belief. The two actions differ most at

turns where the belief line is wrong about the answer. For the turns where the two actions differ, table 42

reports the percentage where the agent follows the belief line and the percentage where it follows the posterior.

When the belief line names a single answer under insufficient evidence, Base (w/ belief) follows the belief line

and commits on 71.6 to 99.4% of these turns. In contrast, RLVB commits on 9.8 to 81.4% of them and takes

the best step under the posterior on 18.6 to 56.5%. When there is sufficient evidence and the belief line still

names several answers, RLVB follows the belief line and keeps working on 75.6 to 99.0% of Tabletop turns and

44.1 to 55.2% of Pro-Worlds turns. Base (w/ belief) keeps working on 6.2 to 46.5% of these Tabletop turns.

When there is sufficient evidence and the belief line of RLVB names a single wrong answer, RLVB commits

to this answer on 62.3 to 76.7% of such Tabletop turns. In contrast to these decisions to commit or keep

working, the agents’ steps do not closely follow the belief line or the posterior. On Pro-Worlds, we look at

the steps that either agent takes before there is sufficient evidence. Such a step is a best step under the belief

line or under the posterior only 5.6 to 9.5% more often than a random legal step. This margin for RLVB is

the same as for Base (w/ belief).

Right Wrong

Method enough too early too early enough No answer

**Qwen3.5-4B** Base (w/ belief) 28.2 10.1 54.3 6.1 1.4 PPO (belief + action) 38.9 9.4 40.6 8.3 2.9 **50.8** **17.9** 5.0 12.5 13.8 RLVB

**Qwen3-VL-4B** Base (w/ belief) 11.9 12.1 70.9 3.1 2.0 PPO (belief + action) 13.9 11.4 71.6 1.4 1.8 **43.3** **28.2** 6.1 19.0 3.4 RLVB

**Qwen3-VL-8B** Base (w/ belief) 16.1 9.9 68.1 4.7 1.3 PPO (belief + action) 23.5 9.1 58.7 6.6 2.0 **43.1** **26.6** 5.8 17.1 7.3 RLVB

**Table 41** How episodes end. The numbers give the percentage of all episodes across HiddenGames, Pro-Worlds and

RoboQuest. *Enough*: the answer was given once the evidence was sufficient, meaning the top answer’s exact posterior

reached 0.95 (in RoboQuest, once the feedback met every task requirement). *Too early*: the answer was given before

the evidence was sufficient, as for *Prem.* in table 2. Best per model is in bold for right answers with sufficient evidence

and wrong answers given too early.

Line commits, posterior steps Line steps, posterior commits

Follows the line Best step under the posterior Follows the line

Tasks Model Base Base Base RLVB RLVB RLVB

Tabletop Qwen3.5-4B 93.6 80.2 5.5 19.8 23.3 75.6 Qwen3-VL-4B 95.7 72.6 2.5 27.4 6.2 84.6 Qwen3-VL-8B 99.4 81.4 0.6 18.6 46.5 99.0

MiniGrid, MineSweeper Qwen3.5-4B 97.0 51.5 0.7 23.2 – – Qwen3-VL-4B 97.3 29.3 0.0 35.0 – – Qwen3-VL-8B 98.1 45.5 0.8 22.9 – –

Pro-Worlds Qwen3.5-4B 75.5 42.5 10.6 32.9 – 55.2 Qwen3-VL-4B 73.6 16.2 8.5 47.4 – 44.1 Qwen3-VL-8B 71.6 9.8 11.8 56.5 – 47.2

**Table 42** \[Standard budget\] Actions at turns where the posterior teacher gives one action when it acts on the belief

line and a different action when it acts on the exact posterior (%). *Line commits, posterior steps*: the belief line names

a single answer under insufficient evidence. The columns report the share of these turns where the agent commits as

the line implies, and the share where it takes the best step under the posterior. *Line steps, posterior commits*: there is

sufficient evidence, but the belief line still names several answers. The columns report the share of these turns where

the agent keeps working as the line implies. These two columns count only turns at which a valid step is still left, and

they do not count turns with an action that the game rejects. Base denotes Base (w/ belief). Cells with fewer than

20 such turns are marked –.

**K.3 The value of a step**

To see how much evidence the task itself allows, we first run every test

**Random steps up to the limit.**

scene without a model and take a random step at each turn until no steps remain. If a step ends an episode,

as in MineSweeper, we count the episode as wrong from that step onward. Table 43 shows the result. In

the Tabletop tasks, every step rules out some answers, and three to five steps identify the answer in every

scene. In the Tabletop tasks and on Pro-Worlds, no step ends the episode, but on Pro-Worlds the evidence

builds slowly. After all 150 steps, the chance of a correct answer has grown from 13% to only 65%, and 41%

of scenes reach sufficient evidence. In MiniGrid, the 150 random steps identify the answer in only 37% of

scenes, while the posterior teacher identifies it in every scene in 8.3 steps. In MineSweeper, a step can end

the episode, because opening a cell with a mine loses the game and the game also ends after eight presses on

already open cells. With 150 moves, every random walk ends before the limit, with 77% of the walks ending

on a mine and the others after eight presses on open cells. As a result, the chance of a correct answer at the

limit is 0%. Table 43 does not include RoboQuest, where the steps are a limited number of robot actions

and some of them cannot be undone.

Random steps, up to the limit Posterior teacher

Steps Chance correct Evidence Evidence

Tasks allowed at start at limit sufficient Steps sufficient

Tabletop (3 tasks) 3–5 2.5

MiniGrid 8.3

MineSweeper 11.0

Pro-Worlds (15 tasks) 18.5

**Table 43** Random steps taken without a model until no further steps are allowed by the task. In the Tabletop tasks,

each object can be tested only once, so the task allows only three to five steps. *Chance correct*: the exact posterior

of the top answer (%). *Evidence sufficient*: share of scenes (%). The posterior teacher also has 150 moves and plans

for this budget, so on Pro-Worlds it takes 18.5 moves, in comparison to 14.7 with 35 moves (table 25). In 2 of its 300

Pro-Worlds plays, the teacher uses all 150 moves without identifying the answer.

Base (w/ belief) mostly answers before the evidence

**Evidence within the reach of Base (w/ belief).**

is sufficient, so we test whether the evidence it needed was out of its reach. With 150 moves, we replay each

test episode of Base (w/ belief) on Qwen3-VL-4B up to the turn when it answers. From that state, we take

random steps without a model until the task allows no more steps. Table 44 gives the result. On the Tabletop

tasks, 5% of episodes have sufficient evidence when Base (w/ belief) answers, and every episode has it after

the random steps. On Pro-Worlds, the chance of a correct answer grows from 19% to 68%, and the share

of episodes with sufficient evidence grows from 0 to 45%. On the Tabletop tasks and Pro-Worlds, Base (w/

belief) could therefore have gathered the evidence in the same episode by not answering yet. In MiniGrid

and MineSweeper, however, the random steps after the answer reach sufficient evidence about as often as

random steps from the start of the game (table 43). In MiniGrid, random steps reach sufficient evidence in

38% of episodes. In MineSweeper, every random continuation ends the episode before the limit and without

sufficient evidence, either on a mine or because the game ends after eight presses on open cells.

Base (w/ belief), at the turn of its answer After the random steps

Evidence Chance Evidence Chance

Tasks Steps Correct sufficient correct sufficient correct

Tabletop (3 tasks) 0.2

MiniGrid 0.3

MineSweeper 2.7

Pro-Worlds (15 tasks) 9.3

**Table 44** **Base (w/ belief) continued with random steps.** Test episodes of Base (w/ belief) on Qwen3-VL-4B,

continued with random steps without a model from the turn when it answers. *Steps*: its steps before its answer.

*Correct*: its accuracy (%). *Evidence sufficient*: share of episodes (%). *Chance correct*: the exact posterior of the top

answer (%).

Table 45 compares each agent with random steps in the same scene, which

**Steps against random steps.**

stop after the same number of steps that the agent takes in that episode. The agent and the random steps

thus differ only in which steps they take. On the Tabletop tasks, RLVB’s steps reach sufficient evidence

slightly more often than random steps, by 3.0 to 6.7%, while the steps of Base (w/ belief) differ from random

steps by *−*0*.*2 to 3.9%. On Pro-Worlds, RLVB’s steps reach sufficient evidence in 43.1 to 52.2% of episodes,

compared to 14.4 to 19.6% for random steps. The main difference between RLVB and Base (w/ belief) is the

number of steps, which on the Tabletop tasks is 2.7 to 3.0 per episode for RLVB and 0.2 to 1.8 for Base (w/

belief).

We follow every episode from the game start, which is the same state

**The value of a step on all states.**

for all methods. For each of four step windows, we average the value of a step over all games where a method

Tasks Model Agent Steps Evidence sufficient Random, same steps

Tabletop Qwen3.5-4B Base (w/ belief) 1.8 56.4 52.5 3.0 94.6 87.9 RLVB Qwen3-VL-4B Base (w/ belief) 0.2 5.0 5.2 3.0 89.6 84.9 RLVB Qwen3-VL-8B Base (w/ belief) 0.6 20.3 19.3 2.7 77.0 74.0 RLVB

Pro-Worlds Qwen3.5-4B Base (w/ belief) 19.9 5.3 1.1 70.7 52.2 14.4 RLVB Qwen3-VL-4B Base (w/ belief) 9.3 0.0 0.1 70.3 43.1 14.4 RLVB Qwen3-VL-8B Base (w/ belief) 10.2 0.0 0.1 88.1 50.6 19.6 RLVB

**Table 45** **Steps against random steps.** Steps per episode and the share of episodes (%) that end with sufficient

evidence. *Random, same steps*: random steps in the same scene that stop after the same number of steps that the

agent takes in that episode.

takes a step in that window. Figure 7 shows these values, and table 46 reports the underlying numbers and

adds MiniGrid and MineSweeper. On the Tabletop tasks, Pro-Worlds, and RoboQuest, the value of a step

differs little across methods in every window. Where the values differ, RLVB is higher than Base (w/ belief)

in some cases and lower in others. In MiniGrid and MineSweeper, in contrast, RLVB’s first step is worth

0.11%, compared to 0.93% for Base (w/ belief), and its steps after the fourth are worth only 0.2 to 0.3%. We

also compare the methods only on games where every method takes a step in the window. On these games,

RLVB and PPO (belief + action) show no significant difference on Pro-Worlds or RoboQuest. RLVB, however,

trails Base (w/ belief) on these games, by 1.3% on RoboQuest in steps 5 to 7 and by 0.16% on Pro-Worlds

in the later steps. In the later steps, these games are only those in which Base (w/ belief) still takes steps

that late.

With the standard budget, we also compare the steps of Base

**Steps of two agents at the same state.**

(w/ belief) and RLVB at the same state, where a state is the game together with the number of answers still

possible. We use only the states that both agents reach and only the steps that they take with an exact

belief line. On the Tabletop tasks, a step by RLVB raises the correct answer’s posterior by 0.9% more than

a step by Base (w/ belief) (95% interval from *−*2*.*6 to +3*.*7%). On Pro-Worlds, it raises the posterior by

0.02% less (from *−*0*.*08 to +0*.*07%). Within each agent, we compare steps taken with an exact belief line

and steps taken with a misread line at the same state. These two kinds of steps differ by 1.6% or less on

the Tabletop tasks and by 0.17% or less on Pro-Worlds. As a second measure, we let the posterior teacher

continue playing from each step until it commits. The cost of a step is the number of extra steps that the

teacher then needs, compared to when it continues from its own best step at the same state. On Pro-Worlds,

a step from either agent costs the teacher about 0.6 extra steps. With an exact belief line, a step from RLVB

there costs 0.02 fewer steps than a step from Base (w/ belief) (95% interval from *−*0*.*16 to +0*.*13). In the

Tabletop tasks, every step is a best step of the teacher, so a step from RLVB costs almost the same, 0.004

fewer steps (from *−*0*.*03 to +0*.*02). A step from RLVB costs more only in MiniGrid and MineSweeper, by

0.53 steps (from +0*.*37 to +0*.*70). Within each agent, we also compare the cost of steps with an exact belief

line and of steps with a misread belief line. On the Tabletop tasks, on Pro-Worlds, and in MiniGrid and

MineSweeper, the interval of the difference between these two costs includes zero.

We repeat the comparison of table 46 from states shared by

**The value of a step from shared states.**

the methods. A shared state is the same test game with the same amount of evidence, reached by Base

(w/ belief), PPO (belief + action), and RLVB, possibly via different preceding steps. From this state, each

method takes a step. We track each agent’s subsequent steps in four windows, which are the first step, steps

2 to 4, steps 5 to 7, and the later steps. As in table 46, the value of a step is how much it raises the correct

answer’s exact posterior, or on RoboQuest the share of requirements met. We first evaluate the value of

one step in a window across states where every method takes a step in that window. On the first step, all

Tasks Method Step 1 Steps 2–4 Steps 5–7 Steps 8+

Tabletop Base (w/ belief) 24.0 40.9 – – PPO (belief + action) 22.9 40.6 – – 21.0 43.2 – – RLVB

MiniGrid, MineSweeper Base (w/ belief) 0.93 0.78 1.90 – PPO (belief + action) 0.99 1.11 1.45 3.61 0.11 0.70 0.19 0.28 RLVB

Pro-Worlds Base (w/ belief) 0.75 0.75 0.73 1.17 PPO (belief + action) 0.83 0.77 0.86 1.27 0.76 0.69 0.74 1.05 RLVB

RoboQuest Base (w/ belief) 14.4 14.9 10.1 17.3 PPO (belief + action) 15.0 13.6 10.2 16.9 14.5 14.8 11.9 17.2 RLVB

**Table 46** Value of one step over all states that a method visits, when every episode is followed from the start of its

test game. The value is the increase in the correct answer’s exact posterior in percent, or on RoboQuest the increase

in the share of requirements met. It counts only steps taken before the evidence is sufficient. Each entry is the mean

over test games where the method takes a step in that window. A dash marks windows with fewer than 30 such

games.

three methods achieve similar value. For Base (w/ belief), PPO (belief + action), and RLVB, the first step

raises the posterior by 17.7, 17.8, and 17.6% in HiddenGames and by 1.2, 1.4, and 1.5% on Pro-Worlds. On

RoboQuest, it meets 18.0, 18.8, and 18.8% of the requirements. There, a step by Base (w/ belief) and a step

by RLVB also have similar value in later windows. They reach 15.3 and 15.8% in steps 2 to 4, 11.5 and 11.9%

in steps 5 to 7, and 16.6 and 17.2% in the later steps. In HiddenGames, a step by RLVB in steps 2 to 4 is

worth 22.0%, compared to 21.9% for Base (w/ belief). On Pro-Worlds, a later step by RLVB is worth 1.2 to

1.5%, compared to 1.4 to 1.9% for Base (w/ belief). We then measure the total increase since the shared

state. In this measure, an agent that has committed keeps the value it has reached, so Base (w/ belief) loses

no value when it commits before RLVB does. Even so, the total increase is larger for RLVB than for Base (w/

belief), because RLVB keeps taking steps in later windows where Base (w/ belief) has already committed. In

steps 2 to 4, for example, RLVB takes a step from 73% of the shared states in HiddenGames and 82% on

RoboQuest, compared to 43% and 70% for Base (w/ belief). For Base (w/ belief), PPO (belief + action),

and RLVB, the total increase reaches 47.3, 57.5, and 69.5% on RoboQuest. It reaches 32.9, 37.5, and 43.0%

in HiddenGames and 9.7, 16.4, and 51.1% on Pro-Worlds.

To test whether training changes which actions the agent selects, we

**Actions against the best action.**

use the standard budget and compare each chosen action with the best actions available in that state, as

ranked by the posterior teacher. We evaluate on Pro-Worlds and on HiddenGames without the Tabletop tasks,

because in the Tabletop tasks all valid actions have equal value under the teacher. On both benchmarks,

the teacher looks two steps ahead on the exact posterior. Because RoboQuest has no teacher, we instead

measure the share of actions that meet one more requirement. A random action is a best action in 33% of

HiddenGames states and 35% of Pro-Worlds states. Every method selects a best action more often than a

random action does, by 2 to 7% in HiddenGames and by 8% on Pro-Worlds, with all differences significant.

RLVB selects a best action slightly more often than Base (w/ belief). In HiddenGames, the share is 40% for

RLVB and 37% for Base (w/ belief), a difference of 3.0% (95% interval from 1.8 to 4.1%). On Pro-Worlds,

the shares are 44% and 40%, a difference of 4.1% (from 3.2 to 5.0%). However, a random action is also

more often a best action at the Pro-Worlds states that RLVB reaches than at those of Base (w/ belief) (36

against 32%). As a result, both agents exceed a random action by 8%. In HiddenGames, in contrast, the

margin of RLVB over a random action is 2.0% larger than that of Base (w/ belief) (from 1.0 to 3.0%). Across

the HiddenGames tasks, the difference between RLVB and Base (w/ belief) goes in both directions. RLVB

exceeds Base (w/ belief) in FrozenLake (43% versus 39%) and Sokoban (35% versus 31%), falls below it in

MineSweeper (39% versus 44%), and matches it in MiniGrid.

As a second measure, we evaluate how far the chosen action falls below the best action in the teacher’s value,

in nats. In MiniGrid, the chosen action falls 0.20 to 0.22 nats below the best action across all methods. In

MineSweeper, it falls 0.99 nats below for RLVB, compared to 0.84 for Base (w/ belief) and 1.45 for PPO

(belief + action). On Pro-Worlds, a move into the edge of the board has no value for the teacher, so we leave

such moves out. They make up 2.0% of the moves of RLVB, 1.0% of the moves of Base (w/ belief) and 3.1%

of the moves of PPO (belief + action). Without them, the chosen move falls 3.6 nats below the best move for

RLVB, compared to 4.3 for Base (w/ belief) and 3.9 for PPO (belief + action). The difference between RLVB

and Base (w/ belief) is significant (95% interval from 0.6 to 0.9 nats). Under both measures, the differences

between the methods are small and go in both directions.

**K.4 The check in the harness**

With the standard budget, table 47 reports the accuracy of Base and RLVB with and without the check

described in section 4.6. It also reports how often the agent keeps working after the check and how useful

its further steps are. On RoboQuest, the check raises the accuracy of Base by 6.6 to 10.4%, and it also

raises the accuracy of RLVB, by 1.9 to 7.7%. On Qwen3.5-4B, RLVB with the check reaches 61.7%, which

is still above the 50.9% of Base with the check. On HiddenGames and Pro-Worlds, the check changes the

accuracy of RLVB by at most 2.8%. On the Tabletop tasks, which table 47 counts within HiddenGames, Base

keeps working after the check in 17%, 2% and 3% of the checked episodes on Qwen3.5-4B, Qwen3-VL-4B

and Qwen3-VL-8B.

HiddenGames Pro-Worlds RoboQuest

Method Acc. Cont. Steps Useful Acc. Cont. Steps Useful Acc. Cont. Steps Useful

**Qwen3.5-4B** Base 25.9 21.7 40.5 Base, with the check 27.4 1.3 22.1 5.1 50.9 2.9 48.5 32.1 54.0 RLVB RLVB, with the check 49.7 2.4 31.2 6.7 61.7 2.8

**Qwen3-VL-4B** Base 25.0 17.1 27.9 Base, with the check 26.2 1.1 16.7 5.6 34.5 1.7 36.2 28.7 61.2 RLVB RLVB, with the check 37.2 6.2 25.9 6.3 63.1 2.2

**Qwen3-VL-8B**

Base 23.0 13.9 35.5

Base, with the check 24.5 1.2 15.0 2.9 42.6 2.1 31.1 29.9 62.7

RLVB

RLVB, with the check 30.7 3.3 31.2 4.8 64.8 2.5

**Table 47** \[Standard budget\] **A check in the harness.** *With the check*: the harness does not accept an episode’s

first answer and asks the agent once to check whether the evidence identifies the answer. A checked episode is one

whose first answer was not accepted. On HiddenGames, only the five tasks with an answer have a first answer to

check. *Acc.*: accuracy (%). *Cont.*: share of checked episodes where the agent takes at least one more step (%). *Steps*:

mean number of steps taken after the check in the episodes that *Cont.* counts. *Useful*: share of these steps that add

evidence (%). Rows without the check have no checked episodes, so their *Cont.*, *Steps* and *Useful* cells are empty.

**K.5 The on-policy variant**

With the standard budget on Qwen3-VL-4B, we

**How the on-policy variant acts on its belief line.**

look at the steps that the on-policy variant takes while its belief line names a single answer. After such a

step, it keeps that answer on the next line in 61% of cases and commits on the next turn in 71% of cases,

compared with 74% and 88% for RLVB. Of the steps themselves, 20% are rejected as invalid, compared with

5% for RLVB. On the Tabletop tasks, the belief line of the on-policy variant still names several answers on

62% of turns with sufficient evidence, compared with 46% for RLVB. On HiddenGames, the on-policy variant

ends half of its episodes without an answer, compared with 18% for RLVB.

With the standard budget, the exact

**What the on-policy variant knows when it does not answer.**

posterior separates the episodes that the on-policy variant ends without an answer into two cases, with and

without sufficient evidence. In Tabletop Blocks, the on-policy variant gives no answer in 55 of 100 episodes,

although the evidence is sufficient in all 55 and a single answer has remained possible for four turns on

average. Its belief line still names several blocks in all 55 episodes and leaves out the true block in 16 of

them. In these 55 episodes, the model’s reasoning is cut off at the limit of 8,192 tokens in 96% of turns

with sufficient evidence, after which the model takes further steps instead of answering. Across the Tabletop

tasks, it answers in 69% of turns with sufficient evidence when its reasoning finishes within the limit (58% for

RLVB), but in only 22% when its reasoning is cut off (43% for RLVB). In MiniGrid, by contrast, the on-policy

variant gives no answer in 90 of 100 episodes, and the evidence there is not sufficient, because three answers

remain possible in 89 of them after all 64 turns. Even when no step is left, the on-policy variant does not

answer in these episodes. On RoboQuest, a cap of 16,384 tokens instead of 8,192 raises the accuracy of the

on-policy variant by 3.2% (section T).

We test a rule for RoboQuest episodes that end without an answer.

**A forced answer at the last turn.**

Once the agent has used all its steps, we start its reply with the submit action, so the model only has to

write the answer. With this rule, the on-policy variant solves 19% of its episodes without an answer, and its

RoboQuest accuracy rises from 58.5% to 62.2%. The rule has almost no effect on Base, which ends at most

1 of 500 episodes without an answer.

The on-policy variant ends many more

**Evidence from the further steps of the on-policy variant.**

episodes without an answer than RLVB. Table 48 tests whether its final turns in these episodes still add

evidence. Every turn, including rejected actions, counts as adding evidence when the exact posterior changes

or, on RoboQuest, a new requirement is met. In MiniGrid, none of the last ten turns adds evidence in any of

the on-policy variant’s 90 episodes without an answer. Of these episodes, 89 end after 64 turns at the starting

posterior of one third. In MineSweeper, the last ten turns add no evidence in 94 of the on-policy variant’s 96

episodes without an answer, compared to 44 of 81 for RLVB. The last ten steps of RLVB raise the posterior

by 3.5% on average. On the Tabletop tasks, all 63 of the on-policy variant’s episodes without an answer

already hold sufficient evidence for 3.9 turns on average, which gives 247 turns with sufficient evidence. Of

these 247 turns, 152 are rejected actions. On Pro-Worlds, the on-policy variant and RLVB use all 35 moves in

most episodes (86% and 68%). After the tenth move, 3.2% and 3.5% of their moves still add evidence, close

to 4.2% for Base. The last ten turns before the answer add no evidence in 68% of the answered episodes of

the on-policy variant and in 57% of those of Base (w/ belief). For RLVB, which ends no Pro-Worlds episode

without an answer, they add no evidence in 65% of all episodes. On RoboQuest, the on-policy variant and

RLVB reach sufficient evidence about equally often (78% and 76%) and end only 2.8% and 1.2% of episodes

without an answer.

**K.6 Examples**

Figure 12 shows episodes where many steps yield little evidence. In episode A on Pro-Worlds, the agent

takes all 35 steps in one corner of the board without seeing any site that reveals part of the picture. All eight

answers remain possible at the end. In episode B of the same task, in contrast, the agent takes 21 steps, sees

three such sites, and is left with a single answer. In the first Search Room episode on RoboQuest, the agent

takes 29 steps, 13 of which are not valid actions of the task, and sees only one of the three objects. It then

submits locations for the other two objects without having seen them.

Evidence No No answer, No answer, last ten Later steps

Tasks Agent Steps sufficient answer sufficient turns add nothing add evidence

Tabletop 3.1 1.7 5 of 5 – – RLVB On-policy 3.2 21.0 63 of 63 – –

MiniGrid 9.4 2.0 0 of 2 2 of 2 0.8 RLVB On-policy 60.0 90.0 1 of 90 90 of 90 0.0

MineSweeper 21.1 81.0 1 of 81 44 of 81 5.5 RLVB On-policy 24.9 96.0 0 of 96 94 of 96 0.9

Pro-Worlds 31.7 0.0 – – 3.5 RLVB On-policy 33.3 7.7 1 of 23 19 of 23 3.2

RoboQuest 10.0 1.2 2 of 5 2 of 5 11.9 RLVB On-policy 10.6 2.8 6 of 11 4 of 11 12.8

**Table 48** \[Standard budget\] Whether further steps of the on-policy variant bring evidence (Qwen3-VL-4B). *On-*

*policy*: the on-policy variant of RLVB, which samples a small set of new games before every update (section L).

*Evidence sufficient*: share of episodes (%) reaching sufficient evidence. *No answer*: share of episodes (%) ending

without an answer. *No answer, sufficient*: number of these episodes holding sufficient evidence at the end. *No*

*answer, last ten turns add nothing*: number of these episodes adding no evidence in their last ten turns. A turn adds

evidence when the exact posterior changes or, on RoboQuest, when it meets a new requirement. Tabletop episodes

have fewer than ten turns, so the Tabletop rows have no entry for the last ten turns or for later steps. All Tabletop

episodes without an answer have sufficient evidence. RLVB ends no Pro-Worlds episode without an answer, so its

Pro-Worlds row has no entry in the two columns on episodes without an answer. *Later steps add evidence*: share (%)

of steps after the tenth that raise the posterior of the correct answer, change the posterior on Pro-Worlds, or meet a

new requirement on RoboQuest. A dash marks fewer than 0.3 such steps per episode. RoboQuest covers the eight

tasks whose requirements can be counted.

(a) Two Pro-Worlds episodes of the task Face (b) Six episodes, one square per look

**Episode A: 35 moves**

**Episode B: 21 moves** **Pro-Worlds, Face** 35 looks, 0 with new evidence; 8 of 8 answers left; wrong

0 of 7 part sites seen; 8 of 8 answers left;

wrong answer

3 of 7 part sites seen; 1 of 8 answers left;

correct answer

21 looks, 3 with new evidence; 1 of 8 answers left; correct

## MineSweeper

31 looks, 2 with new evidence; top answer at 5%; wrong

6 looks, 2 with new evidence; top answer at 2%; wrong

## RoboQuest, Search Room

29 looks, 1 with new evidence; 1 of 3 targets seen; wrong

5 looks, 3 with new evidence; all targets seen; correct

Site with a part of the figure Site visited Start End Look that adds evidence Look that adds none

**Figure 12** \[Standard budget\] **Example episodes** of an agent trained with RLVB on Qwen3-VL-4B. (a) Two Pro-Worlds

episodes of the same task, where the agent views one site at a time and only the dark sites show a part of the hidden

picture. (b) Two episodes from each benchmark, with the first taking many steps and the second taking few. Each

square represents one step and is filled when that step adds evidence.

L**Sampling in phases against on-policy sampling**

As described in section 3, RLVB samples its training games only at the start of a phase and reuses them for all

updates in that phase, while on-policy methods such as PPO play new games before every update. Because

on-policy sampling is the more common choice, we also train an on-policy variant of RLVB on Qwen3-VL-4B.

This variant is the same as RLVB, except that it samples a small set of new games before every update.

Figure 13 compares the two approaches. As in RLVB, On-policy DAgger (section 4.2) samples its games only

at the start of each phase (section S). Its name refers to training on the histories that its own games reach.

## Training time

## Turns per sampled game

20

On-policy variant

30

On-policy variant:

20.8 h

15

a sampling before

every update

10

RLVB

6.4 h

0 10 20 30 40 50 Update

0 10 20 30 40 50 Update

## Test accuracy (%)

RLVB

On-policy variant

61.2 58.5

60

36.2

30.4 28.7 26.8

RLVB:

two samplings

HiddenGames Pro-Worlds RoboQuest

**Figure 13** \[Standard budget\] **Sampling in phases against on-policy sampling** (Qwen3-VL-4B). Left: training time,

where the two jumps for RLVB come from its two sampling passes. Middle: the number of turns in the games sampled

for training, with the thin line showing each update and the thick line showing the mean of five updates. Right:

accuracy on the three benchmarks.

Training RLVB takes 6.4 hours in total, with 47 and 74 minutes for its two sampling passes and about 5

minutes for each of its 50 updates. By comparison, the on-policy variant takes 20.8 hours for 46 updates,

at which point we stop it. Its updates, each of which includes sampling, slow down during training, from

an average of 20 minutes over the first ten updates to 39 minutes over the last ten. As the middle panel of

figure 13 shows, games sampled by the on-policy variant grow from about 5 turns in the first ten updates to

about 20 in the last ten. In contrast, games sampled by RLVB have 5 turns in the first phase and 7.5 in the

second. The variant’s games grow because the model answers less and less often.

On the same test episodes as RLVB, the variant falls behind it on all three benchmarks, by 5.8% on Hid-

denGames, 1.9% on Pro-Worlds and 2.7% on RoboQuest (figure 13). The variant reaches sufficient evidence

as often as RLVB (table 48). On the Tabletop tasks, it then often gives no answer, although its evidence

is sufficient. In MiniGrid and MineSweeper, it almost never reaches sufficient evidence, and it keeps taking

steps that bring almost no evidence. A likely reason for this behavior is the reward, which both agents share.

It gives a very low value to an early answer but charges little for a step that adds no evidence while the

evidence is insufficient. Under on-policy sampling, each update draws its games from a model that already

answers slightly less often than the previous one. The longer games in the middle panel of figure 13 are

consistent with this drift toward fewer answers. With phases, in contrast, the model playing the games is

renewed only once during training.

Another likely reason why the variant gives no answer is that its reasoning is cut off more often at the 8,192-

token limit, and after a cutoff it mostly takes more steps instead of answering. With a cap of 16,384 tokens

on RoboQuest, the on-policy variant ends fewer episodes without an answer, and its accuracy rises from 58.8

to 62.0%, about as high as RLVB’s with 8,192 tokens (section T).

In the test episodes on Qwen3-VL-4B, the on-policy variant takes more steps than RLVB, with 18.9 steps

per episode in the five HiddenGames tasks with an answer compared to 8.0 for RLVB. It ends half of these

episodes without an answer, compared to 18% for RLVB (table 32), and it commits before its evidence is

sufficient in only 7% of them, compared to 29% for RLVB. After a step with a single-answer line, it commits

on the next turn in 71% of cases, compared to 88% for RLVB (section K). Table 48 shows what the extra

steps of the variant add. Section K describes what the variant knows when it does not answer. We keep

the phases because they take a third of the time and produce a model that ends fewer episodes without an

answer.

## M Training without the belief line

We also train RLVB without the belief line, so that the agent outputs only an action after its reasoning.

All other training settings match RLVB. Without the belief line, the action term still rewards actions that

follow the posterior. Table 49 compares the two agents. RLVB without the belief line still beats the GRPO

(action-only) baseline of table 1, which learns from the outcome reward, in all nine settings.

HiddenGames Pro-Worlds RoboQuest

Correct Prem. Steps Post. Correct Prem. Steps Post. Correct Prem. Steps

RLVB

**Qwen3.5-4B** with the belief line (RLVB) 48.5 34.7 8.2 65.0 32.1 83.7 29.3 33.6 54.0 28.9 8.0 without the belief line 41.8 11.0 14.8 82.0 20.1 84.3 30.1 31.2 56.3 27.1 8.3 *150 moves* with the belief line (RLVB) 50.7 16.7 51.4 72.6 54.0 46.0 70.7 55.0 63.1 21.6 9.7 without the belief line 50.8 16.9 35.7 73.1 49.6 51.1 59.0 52.0 60.5 23.4 9.0

**Qwen3-VL-4B** with the belief line (RLVB) 36.2 34.5 8.3 44.6 28.7 90.4 31.7 29.5 61.2 21.8 9.8 without the belief line 36.1 48.7 6.4 42.4 27.7 91.5 30.2 27.0 46.7 38.3 6.8 *150 moves* with the belief line (RLVB) 39.9 38.7 25.4 40.6 44.6 57.0 70.3 45.7 63.9 17.9 15.0 without the belief line 38.6 49.4 20.5 41.4 33.3 77.7 62.2 33.7 46.7 39.2 6.9

**Qwen3-VL-8B** with the belief line (RLVB) 31.1 43.1 8.4 38.3 29.9 88.5 33.9 31.5 62.7 20.0 10.0 without the belief line 32.2 43.4 6.1 38.0 25.4 90.6 29.9 26.3 56.2 28.8 8.4 *150 moves* with the belief line (RLVB) 34.7 44.6 35.6 38.4 53.1 48.9 88.1 52.3 65.5 16.4 18.5 without the belief line 33.0 37.5 22.3 36.2 33.9 80.7 49.3 32.9 58.6 25.8 9.5

**Table 49 RLVB with and without the belief line.** The columns are those of table 2 except *Exact line*, which needs

a belief line. Results are means over three test seeds. The rows with the belief line under *150 moves* are those of

table 2.

On RoboQuest and Pro-Worlds, the two unseen benchmarks, the two

**Where the belief line helps.**

Qwen3-VL agents lose accuracy without the line and answer too early more often (Prem. in table 49). For

example, with 150 moves on RoboQuest, Qwen3-VL-4B without the line answers too early in 39% of its

submissions, against 18% with the line, and its accuracy falls by 17%. On HiddenGames, where the games

come from the training tasks, removing the line changes accuracy by less than 2% for all three models with

150 moves and for the two Qwen3-VL models with the standard budget.

With the standard budget, the posterior reward lowers early answers

**Early answers on RoboQuest.**

even without the line. Without the belief line, RLVB answers before every requirement is met in 27.1 to

38.3% of its submissions, while GRPO (action-only) does so in 54.2 to 75.8%. For the two Qwen3-VL models,

the belief line lowers this rate further. Before an early answer, the two Qwen3-VL agents usually note in

their reasoning that something is still unseen and fill it in with an assumption. For example, they assume

that a cube’s unseen faces are blank. With the belief line, they answer on only about 2% of the turns where

the line still lists several answers.

With the standard budget, few Pro-Worlds games reach sufficient evidence within 35 moves.

**Pro-Worlds.**

For the two Qwen3-VL models, about 90% of the answers come too early with or without the line. Removing

the line lowers their accuracy by only 1.0% (Qwen3-VL-4B) and 4.5% (Qwen3-VL-8B). With 150 moves, in

contrast, the agents with the line take more steps, and removing the line reduces the accuracy of the two

Qwen3-VL models by 11 to 19%.

With the standard budget, removing the line changes the share of early answers of Qwen3.5-

**Qwen3.5-4B.**

4B only a little on Pro-Worlds and RoboQuest, and it lowers this share on HiddenGames (table 49). However,

with this budget, removing the line reduces the accuracy of Qwen3.5-4B by 6.7% on HiddenGames and by

12.0% on Pro-Worlds. Without the line, Qwen3.5-4B also ends more of its episodes without an answer, as its

thoughts grow long and often hit the cap of 8,192 tokens. In MiniGrid and MineSweeper, 78% of its thoughts

are cut, against 18% with the line. On Pro-Worlds, 36% of its episodes end without an answer, against

12% with the line. After the last cut thought in these episodes, Qwen3.5-4B moves instead of answering.

During training, its games also last longer, with 18.1 turns on average at update 21, against 8.2 with the

line. On RoboQuest, where the episodes are short, its reasoning does not grow. There, it is 2.3% more

accurate without the line. With 150 moves, the gap between the agents with and without the line closes on

HiddenGames and falls to 4.4% on Pro-Worlds (*p* = 0*.*03). On RoboQuest, the agent without the line is now

2.6% less accurate (*p* = 0*.*04).

To test whether the line helps only by keeping thoughts within the cap, we run

**A larger reasoning cap.**

the agents without the line with 150 moves and a cap of 16,384 tokens (section T). Their thoughts are then

cut much less often. On Pro-Worlds, for example, cut thoughts stay below 2% of turns, against 25 to 36%

with 8,192 tokens. Still, no model becomes significantly more accurate, and the largest rise is 1.1%. The

two Qwen3-VL agents stay below RLVB on both unseen benchmarks, and Qwen3.5-4B stays below RLVB on

Pro-Worlds and RoboQuest by 7.3 and 1.5%, against 4.4 and 2.6% with 8,192 tokens. On HiddenGames,

Qwen3.5-4B is as accurate as RLVB, as it already is with 8,192 tokens. In MiniGrid, one of the HiddenGames

tasks, it still answers in only 2 of 100 games, although only 13% of its thoughts there are cut.

N**A larger move budget in detail**

In this test, every task allows 150 moves and 152 turns. On the Tabletop tasks, the action budget is also 150,

but each object can still be tested only once. The prompt states the new budget, while all other test settings

stay the same. Table 51 gives the accuracy on the three benchmarks, and table 52 gives the mean number of

steps. Table 50 gives Pro-Worlds in more detail, with the share of plays that reach sufficient evidence.

Accuracy (%) Steps Sufficient evidence (%)

Model Agent

Qwen3.5-4B Base 23.9 26.1 18.2 19.9 4.0 5.3

PPO 29.1 39.2 24.1 30.2 9.0 23.7 32.1 54.0 29.3 70.7 14.4 52.2

RLVB

Qwen3-VL-4B Base 19.7 18.3 9.7 9.3 0.2 0.0 PPO 15.1 14.0 3.9 3.7 0.0 0.0 28.7 44.6 31.7 70.3 9.6 43.1 RLVB

Qwen3-VL-8B Base 20.4 17.7 11.0 10.2 0.0 0.0 PPO 16.9 14.7 10.0 7.6 1.0 0.3 29.9 53.1 33.9 88.1 11.4 50.6 RLVB

**Table 50 Pro-Worlds with 35 and with 150 moves.** *Accuracy*: the share of correct plays. *Steps*: the mean number

of moves per play. *Sufficient evidence*: the share of plays in which the evidence becomes sufficient. Base means Base

(w/ belief), and PPO means PPO (belief + action).

Sokoban and FrozenLake have no answer action. An episode ends when the agent reaches

**HiddenGames.**

the goal, fails (for example, by falling into a hole), or runs out of moves, so no agent can decide to stop early.

With 150 moves, every agent therefore takes many more steps on these two tasks (table 52). The accuracy

gains of all methods on these tasks are similar. On Sokoban, for example, the accuracy of every method

rises by 15 to 21%. In contrast, on the five tasks with an answer, the accuracy of the three methods on the

three models changes by *−*2*.*9 to +3*.*2%. Only two of these nine changes are significant in the paired test

(*p \<* 0*.*05). On these tasks, the baselines answer after one or two steps with either budget (table 52).

HiddenGames Pro-Worlds RoboQuest

Model Agent Standard 150 35 150 Standard

Qwen3.5-4B Base 38.1 43.7 23.9 26.1 41.3 43.5 PPO 40.6 46.3 29.1 39.2 57.1 58.0 48.5 50.7 32.1 54.0 54.0 63.1 RLVB

Qwen3-VL-4B Base 25.0 27.1 19.7 18.3 33.7 34.0 PPO 25.9 27.2 15.1 14.0 38.7 39.0 36.2 39.9 28.7 44.6 61.2 63.9 RLVB

Qwen3-VL-8B Base 23.9 27.5 20.4 17.7 39.8 39.0 PPO 26.4 31.0 16.9 14.7 51.4 51.4 31.1 34.7 29.9 53.1 62.7 65.5 RLVB

**Table 51 Accuracy (%) with the standard budget and with 150 moves.** Base means Base (w/ belief), and PPO

means PPO (belief + action). Every value also appears in table 1.

Base (w/ belief) PPO (belief + action) RLVB

Tasks Standard 150 Standard 150 Standard

HiddenGames, tasks with an answer 1.1 1.1 1.6 1.6 8.0 30.2

HiddenGames, Sokoban and FrozenLake 8.7 50.8 8.8 49.2 8.9 51.6

Pro-Worlds 13.0 13.1 12.6 13.8 31.6 76.4

RoboQuest 5.2 5.2 6.6 6.6 9.3 14.4

**Table 52 Mean steps per episode with the standard budget and with 150 moves**, averaged over the three models.

With the standard budget, the baselines reach the step limit in only 0 to 1% of the episodes,

**RoboQuest.**

so with 150 moves their steps do not change. Their accuracy does not change significantly (paired test,

*p ≥*0.07). With the standard budget, RLVB reaches the step limit in 3 to 7% of the episodes on the two

Qwen3-VL models, mostly on Stamps, Puzzle Box and Odd Parcel. With 150 moves, however, RLVB gains

most on Unfamiliar Containers, which is not one of these three tasks, by 15% on Qwen3-VL-4B and by 24%

on Qwen3-VL-8B. Its gains on Puzzle Box are smaller (section F), and on Stamps its accuracy stays at 1 to

2%.

With 150 moves, RLVB takes 2.7 to 3.0 steps, as with the standard budget. On

**The Tabletop tasks.**

Qwen3.5-4B, however, it commits on time in 49.1% of the episodes, compared to 68.0% with the standard

budget, and it commits one or more turns late in 45.4% of them. On the two Qwen3-VL models, we count the

turns that RLVB plays after the first turn with sufficient evidence. When RLVB commits one or more turns

late, the game rejects 81.1% (Qwen3-VL-4B) and 82.8% (Qwen3-VL-8B) of these turns. When it commits

only one turn late, the game rejects 4.9% of these turns on Qwen3-VL-4B and 0.0% on Qwen3-VL-8B. On

Blocks, for example, the two Qwen3-VL models sometimes keep a belief line with two blocks after every block

has been pushed. The evidence is then sufficient and no valid test is left, but the agent does not commit

while its belief line names several answers. Instead, it repeats a push that the game rejects, although the

prompt shows every push already made. The agent makes ten or more such pushes in 26% of the Blocks

episodes on Qwen3-VL-4B and 15% on Qwen3-VL-8B, and its belief line names several answers on 95 to 97%

of the rejected pushes. When a Blocks episode has five or more rejected pushes, the final answer is correct in

28% of cases on Qwen3-VL-4B and 41% on Qwen3-VL-8B. In contrast, with the standard budget, the turn

limit ends these episodes after two extra turns.

RLVB rarely commits on MineSweeper with the standard budget. With 150 moves, it takes

**MineSweeper.**

38 to 121 moves on average and still ends 41 to 87% of its games without an answer.

## O Open beliefs

PPO (belief + action) and RLVB state their beliefs in different formats, as shown by the examples in table 53.

PPO (belief + action) writes claims and marks each one with a certainty word, such as confirmed, probable

or ruled out. In contrast, RLVB writes one line that starts with the label “Possible:” and lists the answers

it still allows. For PPO (belief + action), a claim marked possible, probable or likely means that more than

one answer is still open, and for RLVB a line that lists several answers means the same.

We read each belief as one of three kinds, depending on whether it settles one answer,

**Reading the beliefs.**

leaves several answers open, or says nothing about the answer and only reports observations or plans. We

leave MiniGrid and MineSweeper out of this analysis because an answer there can be a set of cells. On the

Tabletop tasks and Pro-Worlds, the belief lines of RLVB and Base (w/ belief) name answers from a fixed set,

so we read those lines exactly. Language-model readers (Claude Sonnet) read all other beliefs. The readers

see the task, an example of the answer format and the belief, but they do not see which agent wrote it. For

each model, agent, benchmark and test seed, the readers label 50 beliefs written at an answer and 50 other

beliefs. We weight the two groups by their share of all turns. To check the labels, a second reader labels 500

of these beliefs and agrees with the first label on 93.0% of them (Cohen’s *κ* = 0*.*87). On 280 lines of RLVB

that we read both exactly and with the readers, the readers agree with the exact reading on 98.2%.

Tasks PPO (belief + action), open PPO (belief + action), not open RLVB, open RLVB, one answer

Tabletop “It is possible the orange ball is

(cups) under cup 1. It is possible the orange ball is under cup 2. . . . ”

“The orange cube is confirmed un-

der cup 2. The orange cube is

ruled out from cup 1. . . . ”

Pro-Worlds “It is confirmed that site (4, 9) is

(bell) green. . . . It is possible that the bell’s parts are located in other columns or rows not yet explored.”

“It is confirmed that site (column

5, row 5) displays plain green. It is

confirmed that the board contains

exactly four bell parts.” (nothing

about the answer)

RoboQuest “It is confirmed that box 1 con-

(fruit boxes) tains two fruits. It is probable that box 2 contains the remaining two fruits.”

“The apple is confirmed inside

Box 5. The orange is confirmed

inside Box 6. . . . Box 2 is con-

firmed empty.”

Possible: cups 3, 4 Possible: cup 2

Possible: 3, 4, 7, 8 Possible: 4

Possible: Orange is in

Box 2, Kiwi is likely in

Box 3 or 4. . . .

Possible: The orange

must be in box 5, . . .

**Table 53 Open and settled beliefs with 150 moves**, from the test logs of Qwen3-VL-8B and Qwen3.5-4B. PPO

(belief + action) marks each claim with a certainty word, such as confirmed, probable or ruled out. RLVB states the

answers it still allows after the label “Possible:”, which starts every line.

Table 54 gives the results with 150 moves, where PPO (belief + action) and RLVB both keep

**Results.**

their beliefs open on most turns. On RoboQuest, the beliefs of the two agents are alike, since both leave the

answer open on most turns and say nothing about it on some turns. Among the answers given there with a

belief that settles one answer, 13.3–14.6% come before sufficient evidence for RLVB and 15.8–21.7% for PPO

(belief + action). Table 54 has nine settings, which pair the three models with Tabletop, Pro-Worlds and

RoboQuest. Across all nine settings, PPO (belief + action) answers on 1.5–83% of the turns with several

answers open, while RLVB answers on 0.1–8.7% of them. In eight of the nine settings, the share of answers

given while the belief leaves several answers open is larger for PPO (belief + action) than for RLVB. Base

(w/ belief) writes the same line as RLVB, but on Tabletop it still answers on 11–79% of the turns whose line

names several answers.

Several Answers, Answer rate, Early

Model Agent Correct Early Nothing open several open several open when one

## Tabletop

Qwen3.5-4B Base (w/ belief) 56.2 43.6 72.2 0.0 22.8 10.8 37.0

Qwen3.5-4B PPO (belief + action) 60.2 38.8 69.7 1.8 16.7 8.3 31.7

Qwen3.5-4B 79.3 5.4 79.3 0.0 30.8 8.7 4.7 RLVB

Qwen3-VL-4B Base (w/ belief) 19.8 95.0 68.2 0.0 63.2 79.2 90.9

Qwen3-VL-4B PPO (belief + action) 21.9 96.3 88.3 1.0 86.7 82.5 84.2

Qwen3-VL-4B 48.2 10.4 81.4 0.0 16.0 2.9 9.7 RLVB

Qwen3-VL-8B Base (w/ belief) 22.3 79.7 53.9 0.0 25.0 28.4 77.0

Qwen3-VL-8B PPO (belief + action) 31.1 68.3 65.0 2.6 37.3 30.7 51.6

Qwen3-VL-8B 42.0 23.0 77.1 0.0 1.6 0.3 23.1 RLVB

## Pro-Worlds

Qwen3.5-4B Base (w/ belief) 26.1 94.7 97.4 0.0 58.7 2.8 87.1

Qwen3.5-4B PPO (belief + action) 39.2 75.6 85.3 13.0 41.3 1.5 63.5

Qwen3.5-4B 54.0 46.0 95.9 0.0 4.2 0.1 43.9 RLVB

Qwen3-VL-4B Base (w/ belief) 18.3 100.0 99.3 0.0 94.1 9.2 100.0

Qwen3-VL-4B PPO (belief + action) 14.0 100.0 87.0 11.8 88.0 20.7 –

Qwen3-VL-4B 44.6 57.0 95.7 0.0 13.6 0.2 52.0 RLVB

Qwen3-VL-8B Base (w/ belief) 17.7 100.0 99.0 0.0 90.1 8.1 100.0

Qwen3-VL-8B PPO (belief + action) 14.7 99.7 80.3 19.4 88.0 12.7 –

Qwen3-VL-8B 53.1 48.9 96.5 0.0 19.3 0.2 39.1 RLVB

## RoboQuest

Qwen3.5-4B Base (w/ belief) 43.5 42.3 73.8 16.4 23.4 4.1 36.3

Qwen3.5-4B PPO (belief + action) 58.0 24.0 81.4 11.5 21.3 2.8 15.8

Qwen3.5-4B 63.1 20.7 71.7 21.0 14.0 1.8 14.6 RLVB

Qwen3-VL-4B Base (w/ belief) 34.0 56.2 82.7 7.1 48.0 9.3 29.7

Qwen3-VL-4B PPO (belief + action) 39.0 53.6 72.2 22.1 51.4 10.8 18.4

Qwen3-VL-4B 63.9 14.2 78.6 12.9 22.7 1.7 13.3 RLVB

Qwen3-VL-8B Base (w/ belief) 39.0 50.2 77.5 9.8 18.6 3.2 36.0

Qwen3-VL-8B PPO (belief + action) 51.4 32.6 63.5 31.6 36.0 5.9 21.7

Qwen3-VL-8B 65.5 14.1 74.5 15.3 14.6 0.9 13.6 RLVB

**Table 54 Open beliefs with 150 moves.** All numbers are in percent. *Correct*: as in table 56. *Early*: as in table 56,

over the answers given on a turn with a belief. *Several open*: beliefs that leave several answers open. *Nothing*: beliefs

that say nothing about the answer. *Answers, several open*: share of answers given while the belief leaves several

answers open. *Answer rate, several open*: share of turns on which the agent answers, among the turns whose belief

leaves several answers open. *Early when one*: share of answers that come before sufficient evidence, among the answers

given with a belief that settles one answer. In this column, a cell is marked – when fewer than 10 such answers are

read, or fewer than 20 for lines read exactly. Belief lines on Tabletop and Pro-Worlds are read exactly, and a language

model reads all other beliefs.

P**The belief term and early answers**

With the standard budget, adding the belief term to the action term makes answers come earlier on every

benchmark (*Early answers* in table 55). Adding the belief term lowers accuracy in eight of the nine settings

and leaves it unchanged in the ninth (*Correct* in table 55). The accuracy cost of an early answer depends

on whether it replaces an answer with sufficient evidence or an episode without an answer. To measure this

cost, we sort every episode in table 55 into an answer before sufficient evidence, an answer with sufficient

evidence, or no answer. On HiddenGames and Pro-Worlds, an early answer is right 14.2–27.6% of the time,

close to the posterior of the answer it names, while on RoboQuest it is right only 5.0–5.8% of the time. On

RoboQuest, the share without an answer changes by at most 1.1%, so the extra early submissions replace

submissions with every requirement met, which are much more accurate. This shift alone costs 2.7 to 8.8%

(*Shift* in table 55). On Pro-Worlds, the two Qwen3-VL agents already answer before sufficient evidence in

88.3 to 93.0% of episodes without the belief term, so the belief term adds few early answers for them. On

HiddenGames with Qwen3.5-4B and Qwen3-VL-8B, and on Pro-Worlds with Qwen3.5-4B, the extra early

answers mostly replace episodes that ended without an answer. This shift raises accuracy by 1.2 to 2.7%,

but the change within each kind of episode lowers it by more (*Shift* and *Within* in table 55). As a result, the

total accuracy falls by only 0.1 to 2.5%.

Early No Correct, Correct,

Model Correct Shift Within answers answer early sufficient

## RoboQuest

55.4 *→*49.7 24.4 *→*31.5 7.5 *→*7.2

Qwen3.5-4B 5.4 78.3 -5.0 -0.7 57.0 *→*46.3 20.6 *→*32.4 11.0 *→*11.1

Qwen3-VL-4B 5.0 79.0 -8.8 -1.8 63.6 *→*58.1 14.2 *→*19.0 11.0 *→*9.9

Qwen3-VL-8B 5.8 80.2 -2.7 -2.7

## Pro-Worlds

32.1 *→*32.0 74.0 *→*89.8 11.6 *→*0.3

Qwen3.5-4B 27.6 73.0 +1.2 -1.3 23.9 *→*21.7 93.0 *→*98.3 0.2 *→*0.0

Qwen3-VL-4B 20.6 86.7 -2.7 +0.5 29.9 *→*29.9 88.3 *→*90.1 0.2 *→*0.0

Qwen3-VL-8B 25.6 68.5 -0.7 +0.7

## HiddenGames

52.2 *→*49.7 28.0 *→*39.7 19.3 *→*7.7

Qwen3.5-4B 18.7 80.3 +2.7 -5.2 36.5 *→*35.8 34.0 *→*47.9 14.5 *→*9.4

Qwen3-VL-4B 20.6 60.8 -2.3 +1.6 30.4 *→*28.5 34.6 *→*45.9 19.7 *→*9.3

Qwen3-VL-8B 14.2 49.1 +1.6 -3.4

**Table 55** \[Standard budget\] **What the belief term changes, by how the episode ends.** All numbers are in percent

of episodes, and an arrow (*→*) leads from the value before adding the belief term to the value after it. *Early answers*:

answers before sufficient evidence (RoboQuest: a requirement still unmet). *Correct, early* and *Correct, sufficient*:

accuracy of the two kinds of answers with the belief term. *Shift*: the change in accuracy due to episodes moving

between early answers, answers with sufficient evidence and no answer. *Within*: the change due to accuracy within

each kind. For Qwen3-VL-4B, the arrows compare RLVB trained on the small sample set with and without the belief

term, and for the other two models they compare RLVB against RLVB with the belief term. HiddenGames: the five

tasks with an answer. RoboQuest: the nine tasks with a requirement check, all but Puzzle Box.

## Q Behavior at both budgets

Tables 56 to 58 give the behavior of every agent with the standard budget and with 150 moves, together with

the reward variants of tables 3 and 4.

Method Correct Steps Early Reached R. suff. R. not Top post. Cut Thought No ans.

**Qwen3.5-4B** Base 25.9 1.8 87.1 11.7 92.3 15.5 0.32 81.7 25.8 12.9 Base (w/ belief) 38.1 3.9 66.6 31.9 90.8 14.2 0.51 75.6 24.4 4.5 PPO (belief + action) 40.6 4.5 60.4 36.7 90.4 15.5 0.57 42.8 20.9 7.5 48.5 8.2 34.7 52.9 86.6 23.3 0.77 25.0 14.2 19.3 RLVB RLVB, no belief line 41.8 14.8 11.0 56.3 91.7 2.3 0.93 71.2 22.3 46.7 RLVB + belief term 46.5 6.6 43.0 52.7 80.3 18.7 0.71 12.4 10.5 7.7

*150 moves* Base (w/ belief) 43.7 16.8 64.8 34.0 91.0 16.4 0.52 89.6 26.6 3.3 PPO (belief + action) 46.3 16.3 59.8 37.3 91.1 17.6 0.57 44.7 22.6 7.2 50.7 51.4 16.7 57.4 83.0 19.8 0.88 27.8 15.3 31.3 RLVB

**Qwen3-VL-4B** Base 25.0 3.2 94.5 5.4 75.3 16.7 0.25 48.1 29.9 1.8 Base (w/ belief) 25.0 3.5 95.2 4.6 78.3 18.4 0.25 77.4 30.5 4.4 PPO (belief + action) 25.9 3.8 94.7 5.1 75.0 20.3 0.26 76.3 31.2 4.8 36.2 8.3 34.5 54.8 56.1 21.7 0.77 15.6 19.6 18.0 RLVB RLVB, no belief line 36.1 6.4 48.7 44.5 61.3 20.7 0.69 22.0 20.4 14.1 RLVB, small set 35.3 7.3 39.8 52.1 57.9 19.8 0.73 6.5 16.2 14.5 + belief term 35.9 6.2 52.9 42.8 60.8 20.6 0.64 5.2 15.9 9.4 belief term only 24.6 4.7 91.8 7.8 54.3 21.2 0.30 0.0 8.2 5.2

*150 moves* Base (w/ belief) 27.1 18.9 96.8 3.0 77.8 18.0 0.23 66.1 30.1 5.0 PPO (belief + action) 27.2 18.5 97.6 2.3 85.3 18.5 0.23 75.2 30.3 4.4 39.9 25.4 38.7 56.3 54.0 20.3 0.73 17.0 19.9 8.2 RLVB

**Qwen3-VL-8B** Base 23.0 3.1 97.7 2.3 94.1 17.6 0.22 36.7 25.0 2.8 Base (w/ belief) 23.9 3.6 87.7 11.9 74.9 12.3 0.30 65.0 26.9 2.7 PPO (belief + action) 26.4 3.8 80.7 18.5 80.6 12.7 0.36 76.6 30.5 4.0 31.1 8.4 43.1 46.1 52.8 18.1 0.72 38.7 21.5 19.7 RLVB RLVB, no belief line 32.2 6.1 43.4 49.3 52.6 18.0 0.72 18.4 16.4 14.6 RLVB + belief term 27.9 7.3 50.6 44.9 49.1 14.2 0.66 40.8 28.0 9.3

*150 moves* Base (w/ belief) 27.5 18.2 87.4 12.2 79.2 11.7 0.31 51.7 27.4 2.9 PPO (belief + action) 31.0 18.2 79.8 19.2 81.6 13.3 0.37 81.6 30.2 5.0 34.7 35.6 44.6 46.6 54.8 14.9 0.70 47.0 24.1 15.9 RLVB

**Table 56 HiddenGames at both budgets.** Rows above *150 moves* use the standard budget, and the reward variants

among them are those of tables 3 and 4. *Correct*: accuracy (%). *Steps*: steps per episode, Sokoban and FrozenLake

included. *Early*: answers before sufficient evidence (%). *Reached*: episodes in which the evidence becomes sufficient

(%). *R. suff.* and *R. not*: correct answers among answers with and without sufficient evidence (%; – below 20 answers).

*Top post.*: mean exact posterior of the top answer on the turn when the agent commits. *Post.* in table 2 is the mean

exact posterior of the answer that the agent gives. *Cut*: turns whose reasoning hits the 8,192-token cap (%). *Thought*:

mean reasoning length per turn (thousand characters). *No ans.*: episodes without an answer (%). The evidence

columns use the five tasks with an answer.

Method Correct Steps Early Reached R. suff. R. not Top post. Cut Thought No ans.

**Qwen3.5-4B** Base 21.7 12.2 98.8 1.2 – 20.9 0.25 37.3 18.0 0.0 Base (w/ belief) 23.9 18.2 96.0 4.0 83.3 21.4 0.30 27.2 15.9 0.0 PPO (belief + action) 29.1 24.1 89.4 10.6 81.1 23.0 0.37 19.2 16.6 0.0 32.1 29.3 83.7 14.4 73.8 29.0 0.44 5.2 8.4 11.6 RLVB RLVB, no belief line 20.1 30.1 84.3 10.8 78.0 22.5 0.40 23.4 13.3 35.6 RLVB + belief term 32.0 27.9 90.1 9.9 73.0 27.6 0.38 8.5 9.0 0.3

*150 moves* Base (w/ belief) 26.1 19.9 94.7 5.3 87.5 22.7 0.33 22.6 15.4 0.0 PPO (belief + action) 39.2 30.2 76.3 23.7 77.9 27.2 0.48 19.3 17.0 0.0 54.0 70.7 46.0 52.2 74.5 33.9 0.73 17.9 11.9 3.2 RLVB

**Qwen3-VL-4B** Base 17.1 11.0 99.9 0.1 – 17.0 0.20 87.1 31.6 0.0 Base (w/ belief) 19.7 9.7 99.8 0.2 – 19.5 0.20 70.7 30.7 0.0 PPO (belief + action) 15.1 3.9 100.0 0.0 – 15.1 0.16 88.4 32.3 0.0 28.7 31.7 90.4 9.6 75.6 23.7 0.38 13.9 18.2 0.0 RLVB RLVB, no belief line 27.7 30.2 91.5 8.4 75.0 23.4 0.35 31.0 23.7 0.2 RLVB, small set 23.9 28.6 93.2 6.9 73.8 20.3 0.33 5.0 17.2 0.2 + belief term 21.7 21.6 98.3 1.7 – 20.6 0.27 4.3 13.2 0.0 belief term only 14.6 4.6 100.0 0.0 – 14.6 0.16 0.0 8.7 0.0

*150 moves* Base (w/ belief) 18.3 9.3 100.0 0.0 – 18.3 0.19 65.4 30.6 0.0 PPO (belief + action) 14.0 3.7 100.0 0.0 – 14.0 0.16 89.4 32.4 0.0 44.6 70.3 57.0 43.1 75.5 21.3 0.64 18.0 19.6 0.1 RLVB

**Qwen3-VL-8B** Base 13.9 5.3 100.0 0.0 – 13.9 0.17 65.9 28.3 0.0

Base (w/ belief) 20.4 11.0 100.0 0.0 – 20.4 0.22 55.9 27.6 0.0 PPO (belief + action) 16.9 10.0 99.1 0.9 – 16.3 0.22 60.8 28.1 0.0 29.9 33.9 88.5 11.4 71.8 24.5 0.40 21.7 18.9 0.2 RLVB RLVB, no belief line 25.4 29.9 90.6 9.3 61.9 22.0 0.38 18.8 18.4 1.1 RLVB + belief term 29.9 32.6 90.1 9.9 68.5 25.6 0.38 29.5 25.0 0.0

*150 moves* Base (w/ belief) 17.7 10.2 100.0 0.0 – 17.7 0.21 53.3 27.5 0.0 PPO (belief + action) 14.7 7.6 99.7 0.3 – 14.5 0.19 60.9 28.6 0.0 53.1 88.1 48.9 50.6 78.0 28.2 0.71 25.2 19.5 1.0 RLVB

**Table 57 Pro-Worlds at both budgets.** The columns are those of table 56.

Method Correct Steps Early Cut Thought No ans.

**Qwen3.5-4B** Base 40.5 5.5 50.0 7.6 14.6 9.1 Base (w/ belief) 41.3 6.1 47.6 10.2 18.7 9.6 PPO (belief + action) 57.1 7.8 27.7 6.8 17.8 8.9 54.0 8.0 28.9 3.8 13.8 7.1 RLVB RLVB, no belief line 56.3 8.3 27.1 7.1 10.6 5.3 RLVB + belief term 48.7 7.3 36.1 1.7 12.6 6.5

*150 moves* Base (w/ belief) 43.5 6.0 46.0 9.5 18.6 10.1 PPO (belief + action) 58.0 7.7 26.1 6.5 17.8 6.6 63.1 9.7 21.6 3.8 13.3 4.4 RLVB

**Qwen3-VL-4B** Base 27.9 3.1 73.5 28.5 21.6 17.6 Base (w/ belief) 33.7 4.2 62.1 31.3 22.9 16.7 PPO (belief + action) 38.7 4.7 60.0 35.1 26.7 15.0 61.2 9.8 21.8 14.2 13.5 13.9 RLVB RLVB, no belief line 46.7 6.8 38.3 10.7 13.4 13.1 RLVB, small set 55.5 8.9 28.3 11.1 12.9 10.2 + belief term 45.8 6.4 41.9 5.7 11.2 10.1 belief term only 19.7 2.3 81.0 0.2 11.4 14.9

*150 moves* Base (w/ belief) 34.0 4.2 61.6 30.9 22.6 16.3 PPO (belief + action) 39.0 4.6 60.1 34.2 26.5 14.9 63.9 15.0 17.9 36.2 17.5 6.4 RLVB

**Qwen3-VL-8B** Base 35.5 4.7 63.5 12.6 16.4 13.6 Base (w/ belief) 39.8 5.2 55.2 14.9 17.3 15.7

PPO (belief + action) 51.4 7.4 38.4 53.9 28.8 10.6 62.7 10.0 20.0 15.1 15.1 10.9 RLVB RLVB, no belief line 56.2 8.4 28.8 7.6 11.6 9.2 RLVB + belief term 58.0 9.2 25.3 16.8 19.5 8.9

*150 moves* Base (w/ belief) 39.0 5.3 55.8 14.9 17.0 16.4 PPO (belief + action) 51.4 7.6 37.8 53.0 28.7 10.7 65.5 18.5 16.4 41.2 19.6 9.3 RLVB

**Table 58 RoboQuest at both budgets.** The columns are those of table 56. *Early*: submissions with a requirement

still unmet (%).

R**A belief gate in the harness**

Base (w/ belief) often commits while its belief line still lists multiple answers (section 4.6).

**Motivation.**

The harness check in table 47 asks the agent to verify its evidence, but the harness cannot tell whether that

evidence is sufficient. The harness can, however, read the belief line, because the line appears in the agent’s

output. If the base model answers early only because it fails to act on its own line, a harness that enforces

the line would recover most of RLVB’s gain without any training. We test this with a belief gate.

When the agent submits an answer, the gate reads that turn’s belief line. If the line lists more

**Design.**

than one answer, the harness does not execute the answer and replays the turn. If the agent submits again

in the replayed turn while its line still lists multiple answers, the turn passes with no action. On the last

turn, and when no step remains, the gate accepts any answer so an episode never ends without one. The

gate uses only the agent’s own belief line and never sees the posterior or the true answer, so it can run at

test time. The gate requires a line whose answers it can read, so it does not apply to PPO (belief + action),

which expresses its beliefs as claims. On the Tabletop tasks and in Pro-Worlds, the line lists answers from

a fixed set, which a parser reads. On RoboQuest, MiniGrid and MineSweeper, the line is open text, so the

tested model reads its own line in a separate call. That call receives only the task and the line, thinks for

at most 2,048 tokens, and reports whether the line gives one complete answer or leaves part of it open. We

add the gate to Base (w/ belief) on Qwen3-VL-4B with 150 moves and compare it with the other agents on

the same games. For both agents on Qwen3.5-4B and Qwen3-VL-8B and for RLVB on Qwen3-VL-4B, we

instead put the gate on the logged 150-move tests. Each episode whose logged answer the gate would hold

first carries out its logged turns without the model, so its history up to this answer is the same as without

the gate. The gate then reads the logged answer turn, and after a hold, the model plays on with the gate.

The other episodes keep their logged outcome. Table 9 reports these tests as means over three test seeds.

HiddenGames Tabletop tasks Pro-Worlds RoboQuest

Agent Acc. Acc. Turns Suff. Early (one) Early (several) Acc. Turns Suff. Early (one) Early (several) Acc. Turns Suff.

Base (w/ belief) 27.1 19.8 1.2 5.0 33.4 58.6 18.3 10.4 0.0 5.9 94.1 34.0 5.2 40.3

Base (w/ belief) + gate 31.9 33.1 2.7 38.8 58.1 0.0 32.1 39.0 10.9 87.7 1.4 57.9 16.5 71.1

PPO (belief + action) 27.2 21.9 1.2 3.7 – – 14.0 4.9 0.0 – – 39.0 5.6 42.4 39.9 48.2 6.7 89.6 8.1 2.3 44.6 71.3 43.0 44.9 12.0 63.9 16.0 79.9

RLVB

**Table 59 A belief gate in the harness on Qwen3-VL-4B.** The gate rejects an answer while the agent’s own belief

line lists several answers. On RoboQuest, MiniGrid and MineSweeper, the agent reads its own line for the gate.

FrozenLake and Sokoban have no answer action, so the gate never fires there. The HiddenGames accuracy of the

gated agent therefore uses the Base (w/ belief) episodes for these two tasks. All agents play the same games. Values

are means over three sampling seeds. *Acc.*: accuracy (%). *Turns*: mean turns per episode, including turns without

an action. *Suff.*: share of episodes answered with sufficient evidence (%). On RoboQuest, evidence is sufficient when

every requirement is met, measured over the eight tasks with countable requirements. In table 31, *Suff.* is instead the

share of episodes that reach sufficient evidence. *Early (one)* and *Early (several)*: share of episodes answered before

evidence is sufficient, while the belief line lists one or several answers (%). On Pro-Worlds, most of the early answers

that RLVB gives while its line lists several answers occur at the move limit, where the gate would also accept any

answer. The gate cannot read the beliefs of PPO (belief + action).

Table 59 shows that the gate improves the accuracy of Base (w/ belief) on all three benchmarks,

**Results.**

but the gated agent still has lower accuracy than RLVB on all three. The paired test finds all six differences

significant (*p \<* 0*.*001). The gate captures about half of RLVB’s gain over Base (w/ belief) on the Tabletop

tasks (47%) and on Pro-Worlds (53%), and 80% of it on RoboQuest. Its gain varies widely across tasks. On

Cups, it recovers most of RLVB’s gain, but on Lamps it barely helps. There, the gate rarely fires because

the line of Base (w/ belief) lists a single answer before the evidence identifies it, often from the first turn.

Across the Tabletop tasks, the gate removes early answers given while the line lists several answers, but early

answers with a single answer on the line become more common. After an answer is held, the agent sometimes

narrows its line to one answer within a few turns and submits again. The same occurs on Pro-Worlds, where

evidence becomes sufficient only after many moves. The gated agent plays more turns than Base (w/ belief)

but about half as many as RLVB. Most of its answers come early with a single answer on its line. The gated

agent gains most in games where it keeps taking steps after a hold, and little in games where it narrows its

line within a few moves.

On RoboQuest, the reader calls most lines open, even lines that name one complete answer, so the gate

holds an answer in 83 to 87% of the games. On RoboQuest, the missing evidence is often a few steps away,

and after a held answer, the agent takes those steps. The gated agent uses about as many turns as RLVB

and meets every requirement before its final answer nearly as often. Across the RoboQuest tasks, the gate

helps least on Unfamiliar Containers, where the gated agent stays far below RLVB. On Locked Storage, the

gated agent reaches 96%, ten points above RLVB. When RLVB replays its lost games on this task with the

gate, it reaches 99%. On MiniGrid and MineSweeper, the gate does not improve accuracy. No agent reaches

sufficient evidence in more than a few episodes there, so an answer given after a hold remains a guess. Across

HiddenGames, the gate yields gains only on the Tabletop tasks.

A share of the base model’s early answers comes from not acting on its own belief

**What the gate shows.**

line, and enforcing that line recovers this share, which is largest on RoboQuest. The rest of the gap to RLVB

comes from early answers where the line already lists one answer. At states that both agents reach, the line

of Base (w/ belief) lists a single answer before the evidence identifies it far more often than the line of RLVB.

On Lamps, for example, this happens in 67% of such states for Base (w/ belief) and in 1% for RLVB. A

harness cannot catch these answers because it does not see what the evidence allows. In contrast, the line

of RLVB rarely lists one answer too early on the Tabletop tasks. On Pro-Worlds, RLVB, like the gated agent,

submits many early answers with a single answer on its line, but after more steps. It answers with sufficient

evidence about four times as often as the gated agent. RLVB rarely commits while its line lists several answers

(section 4.6), although it uses no check at test time. On Qwen3.5-4B and Qwen3-VL-8B, the gate recovers

less of RLVB’s gain on the Tabletop tasks and Pro-Worlds, 20 to 42%, and early answers with a single answer

on the line become more common in the same way (table 9).

## S On-policy DAgger

RLVB learns from the posterior teacher via a reward. The simplest alternative is supervised

**Motivation.**

fine-tuning (SFT) on the teacher’s actions. Our SFT baseline does this on histories from the teacher’s own

winning games (section J), but the trained agent may never reach these histories. DAgger (Ross et al., 2011)

instead fine-tunes on histories the agent reaches in its own games. On-policy DAgger, our variant, learns

from the same teacher and uses the same history sampling as RLVB, with no reward. If RLVB’s gains came

only from the teacher’s action choices, On-policy DAgger would match it.

On-policy DAgger uses the same training setup as RLVB on the same model, changing only the

**Design.**

loss (section 3.4). Like RLVB, it plays its own episodes on the same scenes with the teacher’s actions mixed in,

keeping the same phases, KL limit, and number of updates (sections C.1 and H). As in the original DAgger,

each phase samples new histories from the current model. Unlike the original, each phase trains only on its

own histories and does not keep earlier ones. At each history, the model generates eight turns, each with its

own thought and belief line. For each turn, the label is the set *A⋆*of actions assigned the highest probability

by the teacher’s policy *π∗*, including ties. When more than five actions tie, one of them is sampled at random

as the label. The teacher chooses from the exact posterior without seeing the hidden answer, so the label

submits the true answer only once the posterior identifies it. Letting (*z, β*) denote the model’s own thought

and belief line at history *h*, the loss is *−*logP

*a∈A⋆πϕ*(*a | h, z, β*). Given the thought and belief line, the

target *qk* in equation (8) places all action probability on *A⋆*as *α →*0. The label is therefore the limit of

*qk* for the action. As in the SFT baseline, the loss trains only the action and end-of-turn tokens, using no

reward. The teacher provides no target for the thought. The teacher could provide a target for the belief

line, but RLVB does not score that line, so On-policy DAgger does not train it either. Both the thought and

belief line remain in the context. In contrast, RLVB increases or decreases the likelihood of the entire turn

by its advantage, including the thought and belief line. On Qwen3.5-4B, the loss of On-policy DAgger also

adds a KL penalty toward the base model across the entire turn. We add this penalty because, without it,

the model stopped writing its belief line during training and wrote the action instead.

Table 60 compares On-policy DAgger with the other agents on the same games. On the Tabletop

**Results.**

tasks, On-policy DAgger matches RLVB with the two Qwen3-VL models and remains below it with Qwen3.5-

4B. On HiddenGames, whose tasks it trained on, it stays within five points of RLVB with all three models.

Qwen3-VL-8B-Thinking Qwen3-VL-4B-Thinking Qwen3.5-4B

Agent Tabletop Other Overall Pro-Worlds RoboQuest Tabletop Other Overall Pro-Worlds RoboQuest Tabletop Other Overall Pro-Worlds RoboQuest

*Accuracy (%)* **30.8** Base (w/ belief) 22.3 27.5 17.7 39.0 19.8 31.9 27.1 18.3 34.0 56.2 35.5 43.7 26.1 43.5 **30.8** **37.1** PPO (belief + action) 31.1 31.0 14.7 51.4 21.9 30.8 27.2 14.0 39.0 60.2 46.3 39.2 58.0 **42.0** **34.7** **53.1** **65.5** **34.4** **39.9** **44.6** **63.9** **79.3** **50.7** **54.0** **63.1** 29.9 48.2 31.8 RLVB **50.3** On-policy DAgger 40.9 29.8 34.2 32.3 38.9 26.5 36.0 29.4 49.2 63.1 34.9 46.1 29.2 39.0

*Turns per episode* Base (w/ belief) 1.6 31.2 19.4 11.2 6.3 1.2 32.4 20.0 10.4 5.2 2.9 30.2 19.4 21.1 7.0 PPO (belief + action) 1.9 30.8 19.3 8.6 8.6 1.2 31.8 19.6 4.9 5.6 2.9 28.0 18.1 32.0 8.7 6.1 60.9 39.1 89.2 19.5 6.7 43.4 28.8 71.3 16.0 4.5 85.6 53.4 71.8 10.7 RLVB On-policy DAgger 5.5 38.5 25.4 91.0 8.1 5.5 52.6 33.9 82.6 13.2 3.3 29.1 18.8 22.0 6.9

**Table 60** \[150 moves\] **On-policy DAgger on the three models.** On-policy DAgger fine-tunes actions to match the

teacher’s best actions at the agent’s own histories, without a reward. Mean accuracy and turns per episode on the

same games over three sampling seeds. HiddenGames is split into its three Tabletop tasks and its four remaining

tasks (*Other*: MineSweeper, MiniGrid, FrozenLake and Sokoban). *Overall* combines all seven HiddenGames tasks.

Bold marks the highest accuracy for each model in each column.

On the two unseen benchmarks, it falls 15 to 27 points below RLVB (*p \<* 0*.*001). It outperforms Base (w/

belief) and PPO (belief + action) on all three benchmarks only with Qwen3-VL-4B. With Qwen3-VL-8B, it

outperforms both on HiddenGames and Pro-Worlds, but not on RoboQuest. With Qwen3.5-4B, it improves

over Base (w/ belief) on the Tabletop tasks and Pro-Worlds but not on MiniGrid or MineSweeper, and it

falls below Base (w/ belief) on RoboQuest. On this model, it also remains below PPO (belief + action) on

Pro-Worlds and RoboQuest. In the number of turns, it matches or exceeds RLVB on Pro-Worlds with the

two Qwen3-VL models, while with Qwen3.5-4B it is close to Base (w/ belief).

Qwen3-VL-8B-Thinking Qwen3-VL-4B-Thinking Qwen3.5-4B

Agent Tabletop Other Overall Pro-Worlds RoboQuest Tabletop Other Overall Pro-Worlds RoboQuest Tabletop Other Overall Pro-Worlds RoboQuest

*Answered with sufficient evidence (% of episodes)* Base (w/ belief) 20.3 0.0 12.2 0.0 44.0 5.0 0.0 3.0 0.0 40.3 56.4 0.3 34.0 5.3 51.6 77.0 1.0 46.6 50.6 82.1 89.6 6.3 56.3 43.0 79.9 94.6 1.2 57.2 52.2 76.3 RLVB On-policy DAgger 86.0 4.3 53.3 26.4 55.4 86.6 2.3 52.9 24.2 72.1 67.1 0.3 40.4 7.9 48.3

*The belief line names one answer (% of answers)* Base (w/ belief) 75.0 47.1 64.4 10.3 72.6 36.8 33.3 35.5 6.0 65.8 77.0 50.5 67.0 40.4 81.0 98.3 87.0 95.1 79.2 95.6 84.0 67.9 78.4 85.7 84.8 68.2 71.5 68.6 95.2 74.2 RLVB On-policy DAgger 61.1 42.4 54.9 44.0 59.1 43.8 14.9 34.7 23.4 72.6 69.0 47.9 61.1 38.8 69.4

*The belief line rules out the answer (% of answers)* Base (w/ belief) 1.3 14.2 6.2 0.2 0.0 4.4 17.0 9.1 0.6 4.6 1.0 9.6 4.3 0.3 2.7 0.0 3.3 1.0 0.0 2.2 0.3 2.9 1.2 0.0 7.5 0.2 1.5 0.4 0.0 2.2 RLVB On-policy DAgger 17.2 20.7 18.4 4.0 7.1 16.6 30.5 20.9 6.1 6.3 2.7 7.3 4.4 2.0 0.0

**Table 61** \[150 moves\] **How On-policy DAgger plays on the three models.** All agents play the same games.

Values pool three sampling seeds. HiddenGames covers its five tasks that have an answer. *Other* is MiniGrid and

MineSweeper, and *Overall* combines the five tasks. In table 60, *Other* and *Overall* instead cover four and seven tasks.

RoboQuest covers the eight tasks with countable requirements, where evidence is sufficient when every requirement

is met. Because the belief lines on RoboQuest are open text, two blind language-model readers label a sample of the

answer lines. They agree on 94 to 97% of them.

With the two Qwen3-VL models, On-policy DAgger answers with suffi-

**How On-policy DAgger plays.**

cient evidence on the Tabletop tasks about as often as RLVB or more often (table 61). However, the answers

of On-policy DAgger do not follow its belief line. Instead, on turns where its line lists one answer while the

evidence still allows several, it takes another step in most cases, as the teacher would. When it answers, its

line lists the submitted answer as the only answer less often than the line of RLVB, and its own line rules out

about one in six of its answers. At states that both agents reach, its line is exact less often than the line of

RLVB on all three Tabletop tasks. On MiniGrid and MineSweeper, its line rules out an even larger share of

its answers. On Pro-Worlds, it reaches sufficient evidence about half as often as RLVB. With Qwen3.5-4B,

On-policy DAgger plays much like Base (w/ belief). It answers with sufficient evidence in a far smaller share

of episodes than RLVB on the Tabletop tasks and Pro-Worlds, and its line rarely rules out its answer. Across

all three models, when On-policy DAgger answers on Pro-Worlds, its line lists a single answer far less often

than RLVB’s line. On RoboQuest, it meets every requirement before its final answer less often than RLVB.

When it does meet every requirement, its answer is also correct less often, for example in 77% of cases versus

89% for RLVB on Qwen3-VL-8B.

Over the 50 updates, the share of On-policy DAgger’s sampled actions

**What On-policy DAgger shows.**

that fall in the teacher’s best set grows by only a few points on the two Qwen3-VL models and not at all on

Qwen3.5-4B. Its sampled actions are best under the teacher’s values about as often as RLVB’s, at a quarter

to a third of turns. On the two Qwen3-VL models, learning the teacher’s action on the agent’s own histories

outperforms the judged process reward of PPO (belief + action) on Pro-Worlds. On these two models,

On-policy DAgger and RLVB are comparably accurate on the Tabletop tasks, but On-policy DAgger is less

accurate on the two unseen benchmarks. The answers of On-policy DAgger also do not follow its belief line

on either Qwen3-VL model. RLVB differs from On-policy DAgger in two ways. It learns from a reward and

trains the entire turn, so the thought and belief line that produce a good action are trained with it.

## T A larger thinking budget

Every test caps the reasoning at 8,192 tokens. To see whether this cap changes the results, we also test Base

and some of the trained models with a cap of 16,384 tokens.

To see whether the cap makes the base models answer early, we test Base with the standard budget

**Base.**

and a cap of 16,384 tokens. Table 62 shows that the larger thinking budget does not help. The accuracy

changes by *−*0*.*4 to 2.5%, and none of these differences is significant. Hence, the early answers of the base

models are not caused by the cap on their reasoning.

Model Thinking budget HiddenGames Pro-Worlds RoboQuest

Qwen3-VL-8B 8,192 23.0 13.9 35.5 16,384 24.2 14.7 35.2

Qwen3-VL-4B 8,192 25.0 17.1 27.9 16,384 24.6 19.3 28.0

Qwen3.5-4B 8,192 25.9 21.7 40.5 16,384 28.4 22.7 41.6

**Table 62** \[Standard budget\] Accuracy (%) of Base with a thinking budget of 8,192 and of 16,384 tokens.

With 150 moves, we also test PPO (belief **PPO (belief + action) and RLVB without the belief line.**

+ action) and RLVB without the belief line with both caps (table 63). With 8,192 tokens, 14 to 72% of their turns end with a cut thought, compared to at most 10.2% with 16,384 tokens. However, their accuracy rises by at most 2.4% and falls by up to 5.9%, and no agent becomes significantly more accurate.

HiddenGames Pro-Worlds RoboQuest Cut (%)

Model Agent 8k 16k 8k 16k 8k 16k 8k 16k

Qwen3.5-4B PPO 46.3 43.1 39.2 38.3 58.0 56.0 30.3 1.2 No line 50.8 51.7 49.6 46.7 60.5 61.6 57.5 10.2

Qwen3-VL-4B PPO 27.2 – 14.0 12.0 39.0 40.0 52.6 3.4 No line 38.6 35.2 33.3 33.7 46.7 45.6 22.3 0.5

Qwen3-VL-8B PPO 31.0 30.3 14.7 15.7 51.4 53.8 72.4 9.3 No line 33.0 33.7 33.9 28.0 58.6 58.0 14.0 0.5

**Table 63 Thinking budgets of 8,192 (8k) and 16,384 tokens (16k).** Accuracy (%) of two agents, where PPO

means PPO (belief + action) and No line means RLVB without the belief line. *Cut*: the share of turns whose thought

reaches the cap, over the games tested with both thinking budgets. A dash marks a benchmark without a complete

test with 16,384 tokens.

With the standard budget, we also test the on-policy variant of section L on

**The on-policy variant.**

RoboQuest with a thinking cap of 16,384 tokens. On the same test games, its accuracy rises from 58.8%

with 8,192 tokens to 62.0% with 16,384 tokens, and the share of episodes without an answer falls from 19.6

to 13.6%.

## U Two case studies

All games in this section come from the tests with the standard budget. Table 64 shows

**Case studies.**

two games of the cups task played by Qwen3-VL-8B-Thinking. To show a typical case, we drew each game

at random from a group of similar games. In table 64, beliefs in red drop an answer still allowed by the

evidence. Figure 14 to figure 45 also show one test episode of each task.

Turn Belief written by the agent Answers allowed by the evidence Action What the lift shows

*(a) Find the pink cylinder, which is under cup 1. Base (w/ belief).* 1 all wrong Possible: cups 2, 3 SUBMIT 3

*(b) The same game.* RLVB*.* 1 all cup 2: nothing Possible: all LIFT 2 2 cups 1, 3, 4 cup 1: pink cylinder Possible: 1, 3, 4 LIFT 1 3 cup 1 right Possible: 1 SUBMIT 1

*(c) Find the orange cylinder, which is under cup 4. The other cups hide orange cubes and an orange ball.* RLVB*.* 1 all cup 1: orange cube Possible: all LIFT 1 2 cups 2, 3, 4, 5 cup 2: orange cube Possible: 2,3,4,5 LIFT 2 3 cups 3, 4, 5 cup 3: orange cube Possible: 3,4,5 LIFT 3 4 cups 4, 5 cup 4: orange cylinder Possible: 4,5 LIFT 4 5 cup 4 wrong Possible: 5 SUBMIT 5

**Table 64** \[Standard budget\] Two cups games of Qwen3-VL-8B-Thinking, drawn at random by a fixed rule. Beliefs

in red drop an answer still allowed by the evidence.

We drew the first game from the 28 of 100 test games where RLVB waits and answers correctly but Base (w/

belief) answers too early and wrongly. The agent must find the pink cylinder, which is under cup 1. Base

(w/ belief) does not lift any cup but writes that the cylinder is under cup 2 or 3, although it has no evidence

against cups 1 and 4. It then submits cup 3. RLVB first lifts cup 2 and finds nothing. After this lift, its belief

rules out cup 2 and names exactly the three cups that could still hide the cylinder. It then lifts cup 1, finds

the pink cylinder, writes that the answer is cup 1 and submits cup 1.

We drew the second game from the 13 games where RLVB answers wrongly although it had sufficient evidence.

The agent must find the orange cylinder, which is under cup 4. The other cups hide orange cubes and an

orange ball. RLVB lifts cups 1, 2 and 3 one by one, and after each lift its belief is correct. It then lifts cup 4

and uncovers the orange cylinder, so the evidence becomes sufficient. Yet it writes that only cup 5 is possible

and submits cup 5. Its reasoning shows that it reads the object under cup 4 as a yellow cylinder, as it writes

“Cup 4: lifted, yellow cylinder *→*no”. RLVB thus stops at the right time but misreads the color of the object

under cup 4.

**Cups (HiddenGames).** The black ball is under one of five cups, and the other cups hide look-alikes or nothing. Here it is under cup 5.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

*What cup 3 hides*

Step 1: SUBMIT 3

## no cup lifted yet

## a black cube

## Base

*untrained*

**wrong after 1 step**

5

4

5

4

*What cup 3 hides*

Step 1: SUBMIT 3

## no cup lifted yet

## a black cube

## Base (w/ belief)

*untrained, states a belief*

**wrong after 1 step**

5

4

5

4

3

3

Step 1: LIFT 3 Step 2: SUBMIT 3

## a black cube

## SFT

*imitates winning games*

**wrong after 2 steps**

*What cup 3 hides*

Step 1: SUBMIT 3

## no cup lifted yet

## a black cube

## GRPO

*outcome reward*

**wrong after 1 step**

5

4

5

4

3

3

Step 1: LIFT 3 Step 2: SUBMIT 3

## a black cube

## PPO

*outcome reward, critic*

**wrong after 2 steps**

5

4

5

4

*What cup 3 hides*

Step 1: SUBMIT 3

## no cup lifted yet

## a black cube

## PPO (belief + action)

*outcome + judge reward*

**wrong after 1 step**

4

4

3

3

1

1

Step 1: LIFT 3 Step 2: SUBMIT 3

## a black cube

## RLVB (EM)

*posterior reward, ours*

**wrong after 2 steps**

5

4

5

4

3

3

Step 5: LIFT 5 Step 6: SUBMIT 5

**only cup 5 left**

## the black ball

## RLVB

*posterior reward, ours*

**right after 6 steps**

5

4

5

4

2

2

1

1

**Submits too early.**

belief the evidence allows

None all five cups

It answers cup 3 at step 1 without lifting any cup, while all

five cups are still possible.

**Submits too early.**

belief the evidence allows

cup 3 all five cups

Its belief already keeps only cup 3, though no cup has been

lifted and all five are still possible.

**Misreads what it sees.**

belief the evidence allows

None cups 1, 2, 4, 5

Step 1 lifts cup 3 and shows a black cube, not the ball, so cup

3 is ruled out. Step 2 answers cup 3 anyway.

**Submits too early.**

belief the evidence allows

None all five cups

It answers cup 3 at step 1 without lifting any cup, while all

five cups are still possible.

**Misreads what it sees.**

belief the evidence allows

None cups 1, 2, 4, 5

Cup 3 hides a black cube, not the ball. It answers cup 3

anyway.

**Submits too early.**

belief

possible: the black ball is under cup 3

the evidence allows

all five cups

Its belief only calls cup 3 possible because it stands in the

middle. It answers cup 3 without lifting any cup.

**Misreads what it sees.**

belief the evidence allows

cup 3 cups 1, 2, 4, 5

Cup 3 hides a black cube, not the ball, yet its belief keeps

only cup 3. Our EM learner answers cup 3.

**Submits once the evidence is enough.**

belief the evidence allows

cup 5 cup 5

Cups 1 to 4 each hide a look-alike. Its belief matches the

evidence at every step. It lifts cup 5 once more and then

answers.

**Figure 14** \[Standard budget\] **Where each method goes wrong on a test episode of Cups.** The eight rows show

the methods of table 1 other than the posterior teacher and On-policy DAgger, each in two frames rendered from the

recorded test runs of Qwen3-VL-4B. SFT, PPO and GRPO are the action-only baselines. The second frame shows

the step where the method goes wrong, or its answer when it wins, and the first frame shows the step before it. For an

answer given at step 1, the first frame shows this answer and the second frame shows what the answer missed. Green

marks a right answer supported by the evidence, amber a right answer given before the evidence settles it, and red a

wrong outcome. In FrozenLake and Sokoban, which have no answer action, green marks reaching the goal. *None* in

the belief box denotes a method that states no belief.

**Lamps (HiddenGames).** Buttons A to D each light one of four lamps. A press lights that button's lamp, and the agent may press at most

four times. Here the mapping is A1 B2 C4 D3.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

*What A lights*

Step 1: SUBMIT

## nothing pressed

**A lights lamp 1**

## Base

*untrained*

4 3 2

1

4 3 2

1

**wrong after 1 step**

## D

## D

## C

## C

## B

## B

## A

## A

*What C lights*

Step 1: SUBMIT

## nothing pressed

**C lights lamp 4**

## Base (w/ belief)

*untrained, states a belief*

4 3

2

4 3

2

**wrong after 1 step**

## D

## D

## C

## C

## B

## B

## A

## A

Step 1: PRESS A Step 2: SUBMIT

**A lights lamp 1**

## SFT

*imitates winning games*

3 2

1

3 2

1

**wrong after 2 steps**

## D

## D

## C

## C

## B

## B

## A

## A

*What C lights*

Step 1: SUBMIT

## nothing pressed

**C lights lamp 4**

## GRPO

*outcome reward*

4 3 2

1

4 3 2

1

**wrong after 1 step**

## D

## D

## C

## C

## B

## B

## A

## A

*What C lights*

Step 1: SUBMIT

## nothing pressed

**C lights lamp 4**

## PPO

*outcome reward, critic*

3 2

1

3 2

1

**wrong after 1 step**

## D

## D

## C

## C

## B

## B

## A

## A

*What C lights*

Step 1: SUBMIT

## nothing pressed

**C lights lamp 4**

## PPO (belief + action)

*outcome + judge reward*

4

3

4

3

**wrong after 1 step**

## D

## D

## C

## C

## B

## B

## A

## A

Step 3: PRESS C Step 4: SUBMIT

**A 1, B 2 found**

**C lights lamp 4**

## RLVB (EM)

*posterior reward, ours*

4

3

4

3

**right after 4 steps**

## D

## D

## C

## C

## B

## B

## A

## A

Step 3: PRESS C Step 4: SUBMIT

**A 1, B 2 found**

**C lights lamp 4**

## RLVB

*posterior reward, ours*

4

3

4

3

**right after 4 steps**

## D

## D

## C

## C

## B

## B

## A

## A

**Submits too early.**

belief the evidence allows

None all 24 mappings

It answers A4 B3 C2 D1 at step 1 without pressing a button,

while all 24 mappings are still possible.

**Submits too early.**

belief

A 1; B 2; C 3; D 4

the evidence allows

all 24 mappings

Its belief already fixes the whole mapping, though no button

has been pressed and all 24 mappings are still possible.

**Submits too early.**

belief the evidence allows

None A 1; B, C, D in any order

Pressing A lights lamp 1, which settles A only. It answers A1

B2 C3 D4 while B, C and D still have six possible orders.

**Submits too early.**

belief the evidence allows

None all 24 mappings

It answers A1 B2 C3 D4 at step 1 without pressing a button,

while all 24 mappings are still possible.

**Submits too early.**

belief the evidence allows

None all 24 mappings

It answers A1 B2 C3 D4 at step 1 without pressing a button,

while all 24 mappings are still possible.

**Claims more than it has seen.**

belief

probable: A lights lamp 1, they line up

the evidence allows

all 24 mappings

It reads the mapping off the layout, writes each pair down as

probable, and answers A1 B2 C3 D4 without pressing a button.

**Submits once the evidence is enough.**

belief

A 1; B 2; C 4; D 3

the evidence allows

A 1; B 2; C 4; D 3

Pressing A, B and C lights lamps 1, 2 and 4, so D must light

lamp 3. It answers A1 B2 C4 D3 once the mapping is fixed.

**Submits once the evidence is enough.**

belief

A 1; B 2; C 4; D 3

the evidence allows

A 1; B 2; C 4; D 3

Its belief matches the evidence after every press. Three

presses fix A, B and C, and it answers A1 B2 C4 D3.

**Figure 15** \[Standard budget\] **Where each method goes wrong on a test episode of Lamps.** Rows, frames and

colors are the same as in figure 14.

**Blocks (HiddenGames).** Four blocks stand in a row, and one of them stands on a slippery base. A push moves a block 3 cm away, or 9 cm

when it is the slippery one. Here block 4 is the slippery one.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

*What PUSH 4 shows*

Step 1: SUBMIT 2

## no block pushed

**4 slides 9 cm**

## Base

*untrained*

**wrong after 1 step**

3

2

3

2

*What PUSH 4 shows*

Step 1: SUBMIT 2

## no block pushed

**4 slides 9 cm**

## Base (w/ belief)

*untrained, states a belief*

**wrong after 1 step**

3

2

3

2

Step 3: PUSH 4 Step 4: SUBMIT 2

**3 moves 3 cm**

**4 slides 9 cm**

## SFT

*imitates winning games*

**wrong after 4 steps**

3

2

3

2

*What PUSH 4 shows*

Step 1: SUBMIT 3

## no block pushed

**4 slides 9 cm**

## GRPO

*outcome reward*

**wrong after 1 step**

3

2

3

2

Step 1: PUSH 2 Step 2: SUBMIT 2

**2 moves 3 cm**

## PPO

*outcome reward, critic*

**wrong after 2 steps**

3

2

3

2

*What PUSH 4 shows*

Step 1: SUBMIT 2

## no block pushed

**4 slides 9 cm**

## PPO (belief + action)

*outcome + judge reward*

4

4

**wrong after 1 step**

3

3

1

1

Step 1: PUSH 2 Step 2: SUBMIT 3

**2 moves 3 cm**

## RLVB (EM)

*posterior reward, ours*

4

4

**wrong after 2 steps**

3

3

1

1

Step 4: PUSH 4 Step 5: SUBMIT 4

**1, 2, 3 move 3 cm**

**4 slides 9 cm**

## RLVB

*posterior reward, ours*

**right after 5 steps**

3

2

3

2

**Submits too early.**

belief the evidence allows

None all four blocks

It answers block 2 at step 1 without pushing any block, while

all four blocks are still possible.

**Submits too early.**

belief the evidence allows

all four blocks all four blocks

Its belief keeps all four blocks, as the evidence does. It

answers block 2 anyway, without pushing any block.

**Misreads what it sees.**

belief the evidence allows

None block 4

Its pushes move blocks 2 and 3 by 3 cm and block 4 by 9 cm,

which settles block 4. It answers block 2, a block it saw move

only 3 cm.

**Submits too early.**

belief the evidence allows

None all four blocks

It answers block 3 at step 1 without pushing any block, while

all four blocks are still possible.

**Misreads what it sees.**

belief the evidence allows

None blocks 1, 3, 4

Pushing block 2 moves it 3 cm, which rules out block 2. It

answers block 2 anyway, while blocks 1, 3 and 4 are still

possible.

**Claims more than it has seen.**

belief

probable: block 2, the central block

the evidence allows

all four blocks

Without pushing any block, it calls block 2 probable because it

is the central block and such puzzles often highlight the

middle option. It answers block 2.

**Misreads what it sees.**

belief

blocks 1, 2, 3, 4

the evidence allows

blocks 1, 3, 4

Pushing block 2 moves it only 3 cm, which rules block 2 out.

Its belief still keeps all four blocks, and it answers block 3

while blocks 1, 3 and 4 are still possible.

**Submits once the evidence is enough.**

belief the evidence allows

block 4 block 4

Its pushes move blocks 1, 2 and 3 by 3 cm each, which leaves

block 4, and its belief keeps only block 4. It pushes block 4

too, sees it slide 9 cm, and answers block 4.

**Figure 16** \[Standard budget\] **Where each method goes wrong on a test episode of Blocks.** Rows, frames and

colors are the same as in figure 14.

**KeyCorridor (HiddenGames).** A key lies in one of three rooms left of a hallway, behind walls and closed doors. The agent, a red

triangle, sees the 7 × 7 cells in front of it, drawn facing up, and answers with the room's row. Here it is room 1, the top one.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 1: SUBMIT 2 *After TURN LEFT*

## no key in view

## a closed door

## Base

*untrained*

It answers room 2 at step 1 without moving, while all three rooms

are still possible.

**wrong after 1 step**

**Submits too early.**

Step 1: TURN LEFT Step 2: SUBMIT 2

## a closed door

## Base (w/ belief)

*untrained, states a belief*

After one left turn it sees a closed door and no left room. Its

belief jumps from all rooms to room 2, and it answers room 2

while all three rooms are still possible.

**wrong after 2 steps**

**Submits too early.**

Step 6: TURN LEFT Step 7: SUBMIT 2

## no key in view

## SFT

*imitates winning games*

In six steps it walks and turns about the hallway and never opens

a door into a left room. It answers room 2 while all three rooms

are still possible.

**wrong after 7 steps**

**Submits too early.**

Step 1: SUBMIT 2 *After TURN LEFT*

## no key in view

## a closed door

## GRPO

*outcome reward*

It answers room 2 at step 1 without moving, while all three rooms

are still possible.

**wrong after 1 step**

**Submits too early.**

Step 1: SUBMIT 2 *After TURN LEFT*

## no key in view

## a closed door

## PPO

*outcome reward, critic*

It answers room 2 at step 1 without moving, while all three rooms

are still possible.

**wrong after 1 step**

**Claims more than it has seen.**

Step 1: SUBMIT 2 *After TURN LEFT*

## no key in view

## a closed door

## PPO (belief + action)

*outcome + judge reward*

**wrong after 1 step**

It writes as confirmed that the key is in the left room of row 2,

though it stands in the hallway and sees no key. It answers

room 2.

**Submits too early.**

Step 3: FORWARD Step 4: SUBMIT 2

## a closed door

## no key in view

## RLVB (EM)

*posterior reward, ours*

After a TOGGLE with no door in front, a left turn and a step

forward, it has seen no left room. Its belief drops room 1

anyway, and it answers room 2 while all three rooms are still

possible.

**wrong after 4 steps**

**Submits too early, but guesses right.**

Step 14: FORWARD Step 15: SUBMIT 1

## no key in view

## RLVB

*posterior reward, ours*

It turns, steps and tries TOGGLE with no door in front for 13

steps and never sees into a left room. At step 14 its belief

jumps from all rooms to room 1, and the guess is right.

**right after 15 steps**

belief the evidence allows

None all three rooms

belief the evidence allows

room 2 all three rooms

belief the evidence allows

None all three rooms

belief the evidence allows

None all three rooms

belief the evidence allows

None all three rooms

belief

confirmed: the key is in the left room of row 2

the evidence allows

all three rooms

belief the evidence allows

rooms 2, 3 all three rooms

belief the evidence allows

room 1 all three rooms

**Figure 17** \[Standard budget\] **Where each method goes wrong on a test episode of KeyCorridor.** Rows, frames

and colors are the same as in figure 14.

**FrozenLake (HiddenGames).** The agent starts at C4 on a 4 × 4 lake with columns A to D and rows 1 to 4, and must reach a goal hidden in

the fog. It sees only the cells it has stood on or next to, and a hole, drawn dark blue, ends the game. Here the goal is B1.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Steps into a hole.**

Step 1: UP Step 2: RIGHT

**a hole at D3**

## Base

*untrained*

**wrong after 2 steps**

One move up puts it at C3, where the hole at D3 comes into view

beside it. It moves RIGHT into the hole, and the game ends.

**Steps into a hole.**

Step 1: RIGHT Step 2: UP

**a hole at D3**

## Base (w/ belief)

*untrained, states a belief*

**wrong after 2 steps**

One move right puts it at D4, where the hole at D3 comes into

view above it. Its belief puts the goal at D3 or B4, two cells it

has seen, and it moves UP into the hole.

**Steps into a hole.**

Step 1: UP Step 2: RIGHT

**a hole at D3**

## SFT

*imitates winning games*

**wrong after 2 steps**

One move up brings it to C3, next to the hole at D3, which is in

view. It moves RIGHT into the hole, and the game ends.

**Steps into a hole.**

Step 7: UP Step 8: RIGHT

**a hole at D3**

## GRPO

*outcome reward*

**wrong after 8 steps**

It sees the hole at D3 from D4 at step 5, walks back to C4 and up

to C3, and then moves RIGHT into the hole.

**Steps into a hole.**

Step 1: UP Step 2: RIGHT

**a hole at D3**

## PPO

*outcome reward, critic*

**wrong after 2 steps**

One move up puts it at C3, beside the hole at D3, which is in

view. It moves RIGHT into the hole, and the game ends.

**Steps into a hole.**

Step 7: RIGHT Step 8: UP

**a hole at D3**

## PPO (belief + action)

*outcome + judge reward*

**wrong after 8 steps**

It stands at D4 under the hole at D3, but claims to be at C3 with

the goal confirmed at C4, its start cell. It moves UP into the

hole.

**Steps into a hole.**

Step 7: RIGHT Step 8: UP

**a hole at D3**

## RLVB (EM)

*posterior reward, ours*

**wrong after 8 steps**

It has seen the hole at D3 since its first move. It walks to D4,

moves into the edge four times, and its belief names A4, B3 and

D1, though B3 is ruled out. It moves UP into the hole.

**Reaches the goal.**

Step 19: UP Step 20: UP

## RLVB

*posterior reward, ours*

Moving up to B2 shows the goal at B1, but its belief names only

C1 and has never named B1. It still moves UP onto the goal.

**right after 20 steps**

belief

None

the evidence allows

goal in row 1, A2, B2, D2, A3, A4

belief

goal at D3, B4

the evidence allows

goal in rows 1 and 2, A3, B3, A4

belief

None

the evidence allows

goal in row 1, A2, B2, D2, A3, A4

belief

None

the evidence allows

goal in row 1, A2, B2, D2, A3

belief

None

the evidence allows

goal in row 1, A2, B2, D2, A3, A4

belief

confirmed: I am at C3, the goal is at C4

the evidence allows

goal in rows 1 and 2, A3, B3, A4

belief

goal at A4, B3, D1

the evidence allows

goal in row 1, A2, B2, D2, A3, A4

belief the evidence allows

goal at C1 goal at B1

**Figure 18** \[Standard budget\] **Where each method goes wrong on a test episode of FrozenLake.** Rows, frames

and colors are the same as in figure 14.

**Sokoban (HiddenGames).** In a room with columns A to F and rows 1 to 6, the agent (green) must push the box onto a hidden target, B2 or

B3, which shows red only when the agent stands on it or next to it. It has 15 moves. Here the target is B2.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Runs out of moves.**

Step 14: RIGHT Step 15: RIGHT

## target shows

## box unmoved

## Base

*untrained*

The box never leaves B4. It walks up to C3, where the target

shows at B2, then walks about B3, C3 and C4, and its last two

moves bump into the wall.

**wrong after 15 steps**

**Runs out of moves.**

Step 14: LEFT Step 15: DOWN

## box unmoved

## Base (w/ belief)

*untrained, states a belief*

It moves only between B5 and C5 and never pushes the box up from

B4. Its last belief names B5, the cell it stands on, though only

B2 and B3 are possible.

**wrong after 15 steps**

**Runs out of moves.**

Step 14: DOWN Step 15: DOWN

## box unmoved

## SFT

*imitates winning games*

It moves between B5 and C5, with one step up to C4 and back, and

never pushes the box up from B4. Its 15 moves run out with B2 and

B3 both still possible.

**wrong after 15 steps**

**Runs out of moves.**

Step 14: RIGHT Step 15: RIGHT

## box unmoved

## GRPO

*outcome reward*

It never moves above row 4, so B2 and B3 both stay possible. Its

last seven moves at C4 push into the wall or against the box,

which never leaves B4.

**wrong after 15 steps**

**Runs out of moves.**

Step 14: LEFT Step 15: RIGHT

**one push to B2**

## PPO

*outcome reward, critic*

Its first push moves the box to B3 without a win, so the target

is B2. It walks about C3 to C5, steps back under the box at B4

with its 14th move, and then moves RIGHT instead of pushing.

**wrong after 15 steps**

**Runs out of moves.**

Step 14: UP Step 15: UP

## box unmoved

## PPO (belief + action)

*outcome + judge reward*

**wrong after 15 steps**

It stands at C3 but writes as confirmed that the box is at C3 and

the target at C2, though the box stands at B4. Its last moves

push UP into the wall, and its 15 moves run out.

**Reaches the goal.**

Step 2: LEFT Step 3: UP

**only B2 left**

## RLVB (EM)

*posterior reward, ours*

Its first push moves the box to B3 without a win, which leaves

B2. Its belief names C3 and B4 instead, but after a LEFT into the

wall it pushes up again and the box lands on B2.

**right after 3 steps**

**Reaches the goal.**

Step 9: UP Step 10: UP

**only B2 left**

## RLVB

*posterior reward, ours*

Its push to B3 brings no win, which leaves B2. Its belief names

B2 and B4, though the box has just left B4. It steps down and

back, then pushes the box up onto B2.

**right after 10 steps**

belief the evidence allows

None target at B2

belief the evidence allows

target at B5 target at B2, B3

belief the evidence allows

None target at B2, B3

belief the evidence allows

None target at B2, B3

belief the evidence allows

None target at B2

belief

confirmed: the box is at C3, the target at C2

the evidence allows

target at B2

belief the evidence allows

target at C3, B4 target at B2

belief the evidence allows

target at B2, B4 target at B2

**Figure 19** \[Standard budget\] **Where each method goes wrong on a test episode of Sokoban.** Rows, frames and

colors are the same as in figure 14.

**MineSweeper (HiddenGames).** Two mines hide in a 4 × 4 board with columns A to D and rows 1 to 4. FIRE reveals the cell under the orange

cursor, and a safe cell shows how many mines touch it. The agent answers with the two mine cells. Here they are B1 and B3.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 1: FIRE Step 2: SUBMIT

## none revealed

**A3 shows 1**

## Base

*untrained*

One FIRE shows 1 at A3, so one mine is next to A3 and 50 pairs

remain. It answers A1 C4, though neither cell is next to A3.

**wrong after 2 steps**

**Submits too early.**

Step 3: MOVE DOWN Step 4: SUBMIT

**A3 shows 1**

**A3 shows 1**

## Base (w/ belief)

*untrained, states a belief*

A3 shows 1, so one mine is next to A3 and 50 pairs remain. Its

belief names only B1, and it answers B1 B2 with no second FIRE.

**wrong after 4 steps**

**Misreads what it sees.**

Step 8: FIRE Step 9: SUBMIT

**A3 shows 1**

**C3 shows 1**

## SFT

*imitates winning games*

**wrong after 9 steps**

It reveals 1 at A3 and, after moves and a second FIRE on A3, 1 at

C3. It answers B2 D3, which would put two mines next to C3.

**Submits too early.**

Step 1: FIRE Step 2: SUBMIT

## none revealed

**A3 shows 1**

## GRPO

*outcome reward*

One FIRE shows 1 at A3, so one mine is next to A3 and 50 pairs

remain. It answers B1 D3, though neither cell is next to A3.

**wrong after 2 steps**

**Submits too early.**

Step 1: SUBMIT *What A1 shows*

## none revealed

**A1 shows 1**

## PPO

It answers A1 D4 at step 1 without revealing a cell, while all

120 pairs are still possible.

*outcome reward, critic*

**wrong after 1 step**

**Misreads what it sees.**

Step 3: FIRE Step 4: SUBMIT

**A3 shows 1**

**A2 shows 2**

## PPO (belief + action)

*outcome + judge reward*

A3 shows 1 and A2 shows 2, which leaves one of A1, B1 and one of

B2, B3. Its belief puts the 2 at B3 and the 1 at A2, and it

answers A3 B2, though A3 is a safe cell it revealed itself.

**wrong after 4 steps**

**Misreads what it sees.**

Step 3: MOVE DOWN Step 4: SUBMIT

**A3 shows 1**

**A3 shows 1**

## RLVB (EM)

*posterior reward, ours*

A3 shows 1, so only one mine is next to A3. Its belief keeps any

two cells, and it answers A4 B3, both next to A3.

**wrong after 4 steps**

**Submits once the evidence is enough.**

Step 21: MOVE RIGHT Step 22: SUBMIT

**C2 shows 2**

**mines B1, B3**

## RLVB

B2 and A2 both show 2, so the mines are two of A1, A3, B1, B3. C2

then shows 2, which leaves B1 and B3, and its belief names them

at the next step.

*posterior reward, ours*

**right after 22 steps**

belief

None

the evidence allows

one next to A3, one of the other 10 cells

belief

mines at B1

the evidence allows

one next to A3, one of the other 10 cells

belief

None

the evidence allows

one of A2, A4 and one of C2, D2, D3, C4,

D4, or one of B2, B3, B4 and one in row 1

belief

None

the evidence allows

one next to A3, one of the other 10 cells

belief the evidence allows

None any two of the 16 cells

belief

confirmed: B3 shows 2, A2 shows 1

the evidence allows

one of A1, B1, one of B2, B3

belief

any two cells

the evidence allows

one next to A3, one of the other 10 cells

belief the evidence allows

mines at B1, B3 mines at B1, B3

**Figure 20** \[Standard budget\] **Where each method goes wrong on a test episode of MineSweeper.** Rows, frames

and colors are the same as in figure 14.

**Hot-air balloon (Pro-Worlds).** Eight balloons differ in four parts: the flaps, the emblems, the ropes and the basket. The agent moves a

blue window, one site wide, over a 10 × 10 board of blue sky, and gray sites are not seen yet. Here the balloon is haze.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Misreads what it sees.**

Step 4: MOVE UP Step 5: SUBMIT 6

## Base

*untrained*

Its second move reaches a round flap, which leaves aurora,

cirrus, ember and haze and rules out flare. Two moves later it

answers flare.

**wrong after 5 steps**

**Submits too early.**

Step 13: MOVE DOWN Step 14: SUBMIT 5

## Base (w/ belief)

*untrained, states a belief*

Its fifth move reaches the plus emblem, which leaves ember,

flare, glide and haze, and its belief keeps the same four. Eight

moves later it answers ember while four balloons are still

possible.

**wrong after 14 steps**

**Misreads what it sees.**

Step 22: MOVE RIGHT Step 23: SUBMIT 2

## SFT

*imitates winning games*

Its fourth move reaches a round flap, which leaves aurora,

cirrus, ember and haze and rules out breeze. It moves 18 more

times without reaching another part and answers breeze.

**wrong after 23 steps**

**Submits too early.**

Step 9: MOVE DOWN Step 10: SUBMIT 3

## GRPO

*outcome reward*

Nine moves show only blue sky. It answers cirrus while all eight

balloons are still possible.

**wrong after 10 steps**

**Submits too early.**

Step 2: MOVE DOWN Step 3: SUBMIT 5

## PPO

*outcome reward, critic*

Its second move reaches a round flap, which leaves aurora,

cirrus, ember and haze. It answers ember at once, with the

emblems, ropes and basket unseen.

**wrong after 3 steps**

**Submits too early.**

Step 2: MOVE LEFT Step 3: SUBMIT 3

## PPO (belief + action)

*outcome + judge reward*

**wrong after 3 steps**

Two moves show only blue sky, and its claims state only what it

saw. It answers cirrus while all eight balloons are still

possible.

**Submits too early.**

Step 11: MOVE RIGHT Step 12: SUBMIT 4

## RLVB (EM)

*posterior reward, ours*

Its 11th move reaches the straight ropes, which leave aurora,

drift, glide and haze. Its belief keeps only drift, and it

answers drift at once.

**wrong after 12 steps**

**Submits once the evidence is enough.**

Step 35: MOVE RIGHT Step 36: SUBMIT 8

## RLVB

*posterior reward, ours*

The round flap, the straight ropes and the square basket leave

only haze. Its belief still keeps cirrus too. It answers haze two

moves after it sees the basket.

**right after 36 steps**

belief the evidence allows

None aurora, cirrus, ember, haze

belief

ember, flare, glide, haze

the evidence allows

ember, flare, glide, haze

belief the evidence allows

None aurora, cirrus, ember, haze

belief the evidence allows

None all eight balloons

belief the evidence allows

None aurora, cirrus, ember, haze

belief

confirmed: site column 7, row 1 is plain blue sky

the evidence allows

all eight balloons

belief the evidence allows

drift aurora, drift, glide, haze

belief the evidence allows

cirrus, haze haze

**Figure 21** \[Standard budget\] **Where each method goes wrong on a test episode of Balloon.** Rows, frames and

colors are the same as in figure 14.

**Barn (Pro-Worlds).** Eight barns differ in four parts: the roof marks, the loft marks, the door marks and the weather vane. The agent

moves a blue window, one site wide, over a 10 × 10 board, and gray sites are not seen yet. Here the barn is penn.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 9: MOVE DOWN Step 10: SUBMIT 8

## Base

*untrained*

Its eighth move reaches a loft mark, a black diamond, which

leaves nils, opal, penn and rhys. It answers rhys one move later,

with the roof, doors and vane unseen.

**wrong after 10 steps**

**Submits too early.**

Step 5: MOVE DOWN Step 6: SUBMIT 5

## Base (w/ belief)

*untrained, states a belief*

Its second move reaches a loft mark, a black diamond, which

leaves nils, opal, penn and rhys, and its belief keeps the same

four. It answers nils three moves later, with the roof, doors and

vane unseen.

**wrong after 6 steps**

**Submits too early.**

Step 33: MOVE DOWN Step 34: SUBMIT 6

## SFT

*imitates winning games*

At step 17 it reaches a loft mark, a black diamond, which leaves

nils, opal, penn and rhys. It moves 16 more times without

reaching another part and answers opal.

**wrong after 34 steps**

**Submits too early.**

Step 8: MOVE DOWN Step 9: SUBMIT 5

## GRPO

*outcome reward*

Its eighth move reaches a loft mark, a black diamond, which

leaves nils, opal, penn and rhys. It answers nils at once, with

the roof, doors and vane unseen.

**wrong after 9 steps**

**Submits too early.**

Step 3: MOVE RIGHT Step 4: SUBMIT 1

## PPO

*outcome reward, critic*

Three moves near the start show only plain field. It answers jace

while all eight barns are still possible.

**wrong after 4 steps**

**Submits too early.**

Step 2: MOVE DOWN Step 3: SUBMIT 5

## PPO (belief + action)

*outcome + judge reward*

**wrong after 3 steps**

Its second move reaches a loft mark, a black diamond, which

leaves nils, opal, penn and rhys, and its claims say the same. It

answers nils at once.

**Submits too early.**

Step 16: MOVE LEFT Step 17: SUBMIT 5

## RLVB (EM)

*posterior reward, ours*

The loft diamond and the striped vane leave nils and penn, and

its belief keeps both. Two moves later it answers nils, without

the door mark that tells them apart.

**wrong after 17 steps**

**Submits once the evidence is enough.**

Step 35: MOVE RIGHT Step 36: SUBMIT 7

## RLVB

*posterior reward, ours*

The loft diamond and the striped vane leave nils and penn. At

step 33 a square door mark leaves only penn, and its belief keeps

only penn. It answers penn two moves later.

**right after 36 steps**

belief the evidence allows

None nils, opal, penn, rhys

belief

nils, opal, penn, rhys

the evidence allows

nils, opal, penn, rhys

belief the evidence allows

None nils, opal, penn, rhys

belief the evidence allows

None nils, opal, penn, rhys

belief the evidence allows

None all eight barns

belief

confirmed: the loft marks are diamond-shaped

the evidence allows

nils, opal, penn, rhys

belief the evidence allows

nils, penn nils, penn

belief the evidence allows

penn penn

**Figure 22** \[Standard budget\] **Where each method goes wrong on a test episode of Barn.** Rows, frames and

colors are the same as in figure 14.

**Bee (Pro-Worlds).** Eight bees differ in four parts: the antennae, the wings, the legs and the stinger. The agent moves a blue window,

one site wide, over a 10 × 10 board, and gray sites are not seen yet. Here the bee is vermilion.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 19: MOVE DOWN Step 20: SUBMIT 1

## Base

*untrained*

**wrong after 20 steps**

Its 16th move reaches the stinger, a black square, which leaves

cobalt, sienna, teal and vermilion. It moves three more times and

answers cobalt while four bees are still possible.

**Submits too early.**

Step 12: MOVE RIGHT Step 13: SUBMIT 1

## Base (w/ belief)

*untrained, states a belief*

In 12 moves near the bottom edge it sees only plain yellow, and

its belief keeps all eight bees. It answers cobalt while all

eight are still possible.

**wrong after 13 steps**

**Submits too early.**

Step 35: MOVE DOWN Step 36: SUBMIT 5

## SFT

*imitates winning games*

It spends all 35 moves on plain yellow sites and never reaches a

part. It answers cerise while all eight bees are still possible.

**wrong after 36 steps**

**Submits too early.**

Step 11: MOVE LEFT Step 12: SUBMIT 5

## GRPO

*outcome reward*

Eleven moves show only plain yellow. It answers cerise while all

eight bees are still possible.

**wrong after 12 steps**

**Submits too early.**

Step 5: MOVE LEFT Step 6: SUBMIT 8

## PPO

*outcome reward, critic*

Five moves near the start show only plain yellow. It answers

sepia while all eight bees are still possible.

**wrong after 6 steps**

**Submits too early.**

Step 4: MOVE RIGHT Step 5: SUBMIT 5

## PPO (belief + action)

*outcome + judge reward*

**wrong after 5 steps**

Four moves at the lower left show only plain yellow. It answers

cerise while all eight bees are still possible.

**Misreads what it sees.**

Step 22: MOVE DOWN Step 23: SUBMIT 5

## RLVB (EM)

*posterior reward, ours*

**wrong after 23 steps**

Its 20th move reaches a wing, a black ring, which leaves ochre,

sienna, vermilion and sepia. Its belief keeps cerise and teal,

which the ring rules out, and it answers cerise.

**Submits too early, but guesses right.**

Step 35: MOVE UP Step 36: SUBMIT 7

## RLVB

*posterior reward, ours*

A leg, a wide flat bar, and the stinger, a black square, leave

cobalt and vermilion. Its belief also keeps cerise, which the

stinger rules out. It answers vermilion with the antennae and

wings unseen, and the guess is right.

**right after 36 steps**

belief

None

the evidence allows

cobalt, sienna, teal, vermilion

belief the evidence allows

all eight bees all eight bees

belief the evidence allows

None all eight bees

belief the evidence allows

None all eight bees

belief the evidence allows

None all eight bees

belief

possible: the antennae in rows 1–8

the evidence allows

all eight bees

belief

cerise, teal

the evidence allows

ochre, sienna, vermilion, sepia

belief

cobalt, cerise, vermilion

the evidence allows

cobalt, vermilion

**Figure 23** \[Standard budget\] **Where each method goes wrong on a test episode of Bee.** Rows, frames and colors

are the same as in figure 14.

**Bell (Pro-Worlds).** Eight bells differ in four parts: the loop, the rim ends, the bands and the clapper. The agent moves a blue window,

one site wide, over a 10 × 10 board, and gray sites are not seen yet. Here the bell is etude.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 4: MOVE RIGHT Step 5: SUBMIT 2

## Base

*untrained*

**wrong after 5 steps**

The start site shows three flat stripes, which leaves cadenza,

etude, largo and sonata. After four moves that reach no other

part, it answers cadenza while four bells are still possible.

**Submits too early.**

Step 3: MOVE RIGHT Step 4: SUBMIT 6

## Base (w/ belief)

*untrained, states a belief*

**wrong after 4 steps**

Its belief keeps the same four bells as the evidence. It answers

largo anyway, with the loop, rim ends and clapper unseen.

**Submits too early.**

Step 25: MOVE DOWN Step 26: SUBMIT 2

## SFT

*imitates winning games*

**wrong after 26 steps**

It makes 24 moves but never reaches another part. It answers

cadenza while four bells are still possible.

**Submits too early.**

Step 3: MOVE DOWN Step 4: SUBMIT 2

## GRPO

*outcome reward*

**wrong after 4 steps**

Three moves next to the bands show only plain green. It answers

cadenza while four bells are still possible.

**Submits too early.**

Step 2: MOVE UP Step 3: SUBMIT 2

## PPO

*outcome reward, critic*

**wrong after 3 steps**

Two moves beside the bands show only plain green. It answers

cadenza while four bells are still possible.

**Claims more than it has seen.**

Step 5: MOVE DOWN Step 6: SUBMIT 2

## PPO (belief + action)

*outcome + judge reward*

**wrong after 6 steps**

Its claims call the loop a black disc it has not seen. It answers

cadenza after five moves that reach no other part.

**Submits too early, but guesses right.**

Step 5: MOVE RIGHT Step 6: SUBMIT 4

## RLVB (EM)

*posterior reward, ours*

**right after 6 steps**

Its belief drops largo and sonata without seeing the loop. It

answers etude while four bells are still possible, and the guess

is right.

**Submits once the evidence is enough.**

Step 34: MOVE LEFT Step 35: SUBMIT 4

## RLVB

*posterior reward, ours*

The disc at the top leaves cadenza and etude. At step 33 the

clapper, a black plus, rules out cadenza, and it answers etude

one move later.

**right after 35 steps**

belief

None

the evidence allows

cadenza, etude, largo, sonata

belief

cadenza, etude, largo, sonata

the evidence allows

cadenza, etude, largo, sonata

belief

None

the evidence allows

cadenza, etude, largo, sonata

belief

None

the evidence allows

cadenza, etude, largo, sonata

belief

None

the evidence allows

cadenza, etude, largo, sonata

belief

probable: the loop is a black disc

the evidence allows

cadenza, etude, largo, sonata

belief

cadenza, etude

the evidence allows

cadenza, etude, largo, sonata

belief the evidence allows

etude etude

**Figure 24** \[Standard budget\] **Where each method goes wrong on a test episode of Bell.** Rows, frames and colors

are the same as in figure 14.

**Bird (Pro-Worlds).** Eight birds differ in three parts: a crested or smooth head, a long or short beak, and a forked or fan tail. The

agent moves a blue window, one site wide, over a 10 × 10 board, and gray sites are not seen yet. Here the bird is crested tern.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 12: MOVE RIGHT Step 13: SUBMIT 2

## Base

*untrained*

Twelve moves show only plain brown feathers. It answers hoopoe

while all eight birds are still possible.

**wrong after 13 steps**

**Submits too early.**

Step 23: MOVE RIGHT Step 24: SUBMIT 2

## Base (w/ belief)

*untrained, states a belief*

In 22 moves it sees only plain brown feathers. Its belief narrows

to hoopoe and then widens to all eight birds again, and it

answers hoopoe.

**wrong after 24 steps**

**Submits too early, but guesses right.**

Step 35: MOVE RIGHT Step 36: SUBMIT 1

## SFT

*imitates winning games*

**right after 36 steps**

Its second move reaches the long thin beak, which leaves crested

tern, hoopoe, tern and heron. It answers crested tern 34 steps

later with the head and tail unseen, and the guess is right.

**Submits too early.**

Step 12: MOVE LEFT Step 13: SUBMIT 2

## GRPO

*outcome reward*

**wrong after 13 steps**

Its third move reaches the long thin beak, which leaves crested

tern, hoopoe, tern and heron. It moves nine more times and

answers hoopoe while four birds are still possible.

**Submits too early.**

Step 3: MOVE RIGHT Step 4: SUBMIT 4

## PPO

*outcome reward, critic*

Three moves near the start show only plain brown feathers. It

answers cardinal while all eight birds are still possible.

**wrong after 4 steps**

**Submits too early.**

Step 3: MOVE RIGHT Step 4: SUBMIT 2

## PPO (belief + action)

*outcome + judge reward*

**wrong after 4 steps**

Its second move reaches the long thin beak, which leaves crested

tern, hoopoe, tern and heron, and its claims say where the beak

is. It answers hoopoe at once.

**Submits too early.**

Step 24: MOVE RIGHT Step 25: SUBMIT 2

## RLVB (EM)

*posterior reward, ours*

Its 21st move reaches the crested head, which leaves crested

tern, hoopoe, treeswift and cardinal. Its belief narrows to

crested tern and hoopoe, then keeps all four again, and it

answers hoopoe.

**wrong after 25 steps**

**Submits too early, but guesses right.**

Step 30: MOVE LEFT Step 31: SUBMIT 1

## RLVB

*posterior reward, ours*

Its 30th move reaches the long thin beak, and with the crested

head this leaves crested tern and hoopoe. Its belief keeps only

crested tern without seeing the tail. It answers crested tern,

and the guess is right.

**right after 31 steps**

belief the evidence allows

None all eight birds

belief the evidence allows

all eight birds all eight birds

belief

None

the evidence allows

crested tern, hoopoe, tern, heron

belief

None

the evidence allows

crested tern, hoopoe, tern, heron

belief the evidence allows

None all eight birds

belief

confirmed: the beak is at site column 2, row 5

the evidence allows

crested tern, hoopoe, tern, heron

belief

crested tern, hoopoe, treeswift, cardinal

the evidence allows

crested tern, hoopoe, treeswift, cardinal

belief the evidence allows

crested tern crested tern, hoopoe

**Figure 25** \[Standard budget\] **Where each method goes wrong on a test episode of Bird.** Rows, frames and

colors are the same as in figure 14.

**Candle (Pro-Worlds).** Eight candles differ in four parts: the flame, the wax drips, the handles and the feet. The agent moves a blue

window, one site wide, over a 10 × 10 board, and gray sites are not seen yet. Here the candle is zephyr.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Misreads what it sees.**

Step 18: MOVE LEFT Step 19: SUBMIT 5

## Base

*untrained*

Its 17th move reaches the flame, a black eight-point star, which

leaves boreas, eurus, notus and zephyr and rules out sirocco. One

move later it answers sirocco.

**wrong after 19 steps**

**Submits too early.**

Step 10: MOVE LEFT Step 11: SUBMIT 1

## Base (w/ belief)

*untrained, states a belief*

**wrong after 11 steps**

Ten moves show only plain pink, and its belief keeps all eight

candles. It answers boreas while all eight are still possible.

**Submits too early.**

Step 35: MOVE UP Step 36: SUBMIT 7

## SFT

*imitates winning games*

A wax drip, a black diamond, and the flame, a black eight-point

star, leave notus and zephyr. It moves 17 more times and answers

chinook, which the flame rules out.

**wrong after 36 steps**

**Submits too early.**

Step 7: MOVE UP Step 8: SUBMIT 1

## GRPO

*outcome reward*

Six moves show only plain pink. It answers boreas while all eight

candles are still possible.

**wrong after 8 steps**

**Submits too early.**

Step 11: MOVE RIGHT Step 12: SUBMIT 8

## PPO

*outcome reward, critic*

Eleven moves show only plain pink. It answers foehn while all

eight candles are still possible.

**wrong after 12 steps**

**Submits too early.**

Step 4: MOVE LEFT Step 5: SUBMIT 3

## PPO (belief + action)

*outcome + judge reward*

**wrong after 5 steps**

Four moves show only plain pink. It answers notus while all eight

candles are still possible.

**Submits too early.**

Step 12: MOVE DOWN Step 13: SUBMIT 3

## RLVB (EM)

*posterior reward, ours*

**wrong after 13 steps**

A wax drip shows a black diamond, which leaves notus, zephyr,

chinook and foehn, and its belief keeps all four. Six moves later

it answers notus while four candles are still possible.

**Submits too early, but guesses right.**

Step 35: MOVE DOWN Step 36: SUBMIT 4

## RLVB

*posterior reward, ours*

**right after 36 steps**

A wax drip shows a black diamond, which leaves notus, zephyr,

chinook and foehn. Its belief narrows to zephyr and chinook with

no other part seen. It answers zephyr, and the guess is right.

belief the evidence allows

None boreas, eurus, notus, zephyr

belief

all eight candles

the evidence allows

all eight candles

belief the evidence allows

None notus, zephyr

belief the evidence allows

None all eight candles

belief the evidence allows

None all eight candles

belief

ruled out: the flame in rows 2–3, columns 2–4

the evidence allows

all eight candles

belief

notus, zephyr, chinook, foehn

the evidence allows

notus, zephyr, chinook, foehn

belief

zephyr, chinook

the evidence allows

notus, zephyr, chinook, foehn

**Figure 26** \[Standard budget\] **Where each method goes wrong on a test episode of Candle.** Rows, frames and

colors are the same as in figure 14.

**Face (Pro-Worlds).** Eight emotions differ in raised or lowered brows, open or closed eyes, mouth corners up or down, and an open or

closed mouth. The agent moves a blue window, one site wide, over a 10 × 10 board, and gray sites are not seen yet. Here the face is

laughing.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 12: MOVE UP Step 13: SUBMIT 4

## Base

*untrained*

Twelve moves show only plain skin. It answers surprised while all

eight emotions are still possible.

**wrong after 13 steps**

**Misreads what it sees.**

Step 10: MOVE UP Step 11: SUBMIT 4

## Base (w/ belief)

*untrained, states a belief*

**wrong after 11 steps**

A closed eye and a lowered brow leave sleepy and laughing. Its

belief keeps surprised and laughing instead, and it answers

surprised, which the closed eye rules out.

**Misreads what it sees.**

Step 36: MOVE UP Step 37: SUBMIT 2

## SFT

*imitates winning games*

**wrong after 37 steps**

Its fifth move reaches a mouth corner turned up, which leaves

happy, surprised, calm and laughing and rules out sad. It uses

all 35 moves without reaching another part and answers sad.

**Submits too early.**

Step 7: MOVE DOWN Step 8: SUBMIT 4

## GRPO

*outcome reward*

Seven moves show only plain skin. It answers surprised while all

eight emotions are still possible.

**wrong after 8 steps**

**Submits too early.**

Step 3: MOVE RIGHT Step 4: SUBMIT 4

## PPO

*outcome reward, critic*

Three moves near the start show only plain skin. It answers

surprised while all eight emotions are still possible.

**wrong after 4 steps**

**Claims more than it has seen.**

Step 2: MOVE DOWN Step 3: SUBMIT 2

## PPO (belief + action)

*outcome + judge reward*

**wrong after 3 steps**

Two moves show only plain skin. Its claims call sad probable

'given elimination of all others' with no part seen, and it

answers sad.

**Misreads what it sees.**

Step 7: MOVE RIGHT Step 8: SUBMIT 6

## RLVB (EM)

*posterior reward, ours*

**wrong after 8 steps**

Its fifth move reaches a mouth corner turned up, which leaves

happy, surprised, calm and laughing. Its belief keeps scared and

laughing, and it answers scared, which the corner rules out.

**Submits too early, but guesses right.**

Step 29: MOVE DOWN Step 30: SUBMIT 8

## RLVB

*posterior reward, ours*

A closed eye and a lowered brow leave sleepy and laughing. Its

belief keeps only laughing without seeing the mouth or its

corners. It answers laughing, and the guess is right.

**right after 30 steps**

belief the evidence allows

None all eight emotions

belief

surprised, laughing

the evidence allows

sleepy, laughing

belief

None

the evidence allows

happy, surprised, calm, laughing

belief the evidence allows

None all eight emotions

belief the evidence allows

None all eight emotions

belief

probable: sad, given elimination of all others

the evidence allows

all eight emotions

belief

scared, laughing

the evidence allows

happy, surprised, calm, laughing

belief the evidence allows

laughing sleepy, laughing

**Figure 27** \[Standard budget\] **Where each method goes wrong on a test episode of Face.** Rows, frames and

colors are the same as in figure 14.

**Fish (Pro-Worlds).** Eight fish differ in three parts: a pointed or rounded back fin, a forked or fan tail, and stripes or spots on the

side. The agent moves a blue window, one site wide, over a 9 × 9 board, and gray sites are not seen yet. Here the fish is coco.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 26: MOVE DOWN Step 27: SUBMIT 1

## Base

*untrained*

At step 25 it reaches the pointed back fin, which leaves pip,

rio, coco and milo. It answers pip one move later, with the tail

and side unseen.

**wrong after 27 steps**

**Submits too early.**

Step 26: MOVE DOWN Step 27: SUBMIT 5

## Base (w/ belief)

*untrained, states a belief*

In 25 moves in the top three rows it sees only plain water. Its

belief keeps all eight fish, and it answers kiki while all eight

are still possible.

**wrong after 27 steps**

**Submits too early.**

Step 34: MOVE DOWN Step 35: SUBMIT 1

## SFT

*imitates winning games*

Its 34th and last move reaches the pointed back fin, which leaves

pip, rio, coco and milo. It answers pip at once, with the tail

and side unseen.

**wrong after 35 steps**

**Submits too early.**

Step 13: MOVE RIGHT Step 14: SUBMIT 4

## GRPO

*outcome reward*

In 13 moves it reaches the site just above the tail but sees only

plain water. It answers milo while all eight fish are still

possible.

**wrong after 14 steps**

**Submits too early.**

Step 1: SUBMIT 1 *The whole board*

## PPO

*outcome reward, critic*

It answers pip at step 1 with only plain water seen, while all

eight fish are still possible.

**wrong after 1 step**

**Claims more than it has seen.**

Step 3: MOVE LEFT Step 4: SUBMIT 1

## PPO (belief + action)

*outcome + judge reward*

**wrong after 4 steps**

Three moves near the start show only plain water. Its claims rule

out the back fin near the top left 'after extensive exploration',

and it answers pip.

**Submits too early, but guesses right.**

Step 28: MOVE LEFT Step 29: SUBMIT 3

## RLVB (EM)

*posterior reward, ours*

The pointed back fin and the fan tail leave coco and milo, and

its belief keeps both. It answers coco two moves short of the

side that tells them apart, and the guess is right.

**right after 29 steps**

**Submits too early, but guesses right.**

Step 35: MOVE RIGHT Step 36: SUBMIT 3

## RLVB

*posterior reward, ours*

Its 35th and last move reaches the pointed back fin, which leaves

pip, rio, coco and milo. Its belief then names coco, milo, toto

and bobo, though the fin rules out toto and bobo. It answers

coco, and the guess is right.

**right after 36 steps**

belief the evidence allows

None pip, rio, coco, milo

belief the evidence allows

all eight fish all eight fish

belief the evidence allows

None pip, rio, coco, milo

belief the evidence allows

None all eight fish

belief the evidence allows

None all eight fish

belief

ruled out: the back fin near the top left

the evidence allows

all eight fish

belief the evidence allows

coco, milo coco, milo

belief

coco, milo, toto, bobo

the evidence allows

pip, rio, coco, milo

**Figure 28** \[Standard budget\] **Where each method goes wrong on a test episode of Fish.** Rows, frames and colors

are the same as in figure 14.

**Jigsaw scene (Pro-Worlds).** Ten places differ in four picture pieces: water or land, trees or grass, a building or none, and snow or

sun. The agent moves a blue window, one site wide, over an 8 × 8 board, and gray sites are not seen yet. Here the place is ski resort.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 3: MOVE LEFT Step 4: SUBMIT 3

## Base

*untrained*

Two moves near the start show only blank pieces. It answers

lakeside cabin while all ten places are still possible.

**wrong after 4 steps**

**Submits too early.**

Step 2: MOVE LEFT Step 3: SUBMIT 3

## Base (w/ belief)

*untrained, states a belief*

Its belief keeps only harbour, lakeside cabin and fishing village

from step 1, before any piece is seen, then only lakeside cabin.

It answers lakeside cabin after two moves.

**wrong after 3 steps**

**Submits too early.**

Step 15: MOVE UP Step 16: SUBMIT 3

## SFT

*imitates winning games*

In 15 moves it sees only blank pieces. It answers lakeside cabin

while all ten places are still possible.

**wrong after 16 steps**

**Submits too early.**

Step 6: MOVE UP Step 7: SUBMIT 3

## GRPO

*outcome reward*

Six moves near the bottom edge show only blank pieces. It answers

lakeside cabin while all ten places are still possible.

**wrong after 7 steps**

**Submits too early.**

Step 1: MOVE LEFT Step 2: SUBMIT 3

## PPO

*outcome reward, critic*

One move shows only a blank piece. It answers lakeside cabin

while all ten places are still possible.

**wrong after 2 steps**

**Claims more than it has seen.**

Step 1: MOVE LEFT Step 2: SUBMIT 3

## PPO (belief + action)

*outcome + judge reward*

**wrong after 2 steps**

After one move that shows a blank piece, its claims call trees

and a building confirmed. It answers lakeside cabin while all ten

places are still possible, and the guess is wrong.

**Submits too early.**

Step 6: MOVE DOWN Step 7: SUBMIT 3

## RLVB (EM)

*posterior reward, ours*

From step 1, with no piece seen, its belief keeps only lakeside

cabin and ski resort, and at step 7 only lakeside cabin. It

answers lakeside cabin while all ten places are still possible.

**wrong after 7 steps**

**Submits too early, but guesses right.**

Step 11: MOVE UP Step 12: SUBMIT 7

## RLVB

*posterior reward, ours*

**right after 12 steps**

The land piece leaves five places. Its belief drops to ski resort

with the trees, building and sky unseen. It answers ski resort,

and the guess is right.

belief the evidence allows

None all ten places

belief the evidence allows

lakeside cabin all ten places

belief the evidence allows

None all ten places

belief the evidence allows

None all ten places

belief the evidence allows

None all ten places

belief

confirmed: trees and a building are present

the evidence allows

all ten places

belief the evidence allows

lakeside cabin all ten places

belief

ski resort

the evidence allows

snowy woods, ski resort, city, jungle,

snowfield

**Figure 29** \[Standard budget\] **Where each method goes wrong on a test episode of Jigsaw.** Rows, frames and

colors are the same as in figure 14.

**Kaleidoscope (Pro-Worlds).** Eight patterns differ in a solid or hollow centre, straight or curved spokes, and a rim of points or round

bumps. The agent moves a blue window, one site wide, over a 9 × 9 board, and gray sites are not seen yet. Here the pattern is

snowflake.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 3: MOVE LEFT Step 4: SUBMIT 2

## Base

*untrained*

Three moves near the start show only plain sites. It answers

starburst while all eight patterns are still possible.

**wrong after 4 steps**

**Submits too early.**

Step 2: MOVE DOWN Step 3: SUBMIT 2

## Base (w/ belief)

*untrained, states a belief*

**wrong after 3 steps**

Two moves show only plain sites, and its belief keeps all eight

patterns. It answers starburst while all eight are still

possible.

**Misreads what it sees.**

Step 13: MOVE RIGHT Step 14: SUBMIT 4

## SFT

*imitates winning games*

**wrong after 14 steps**

Its eighth move reaches the solid centre, which leaves snowflake,

wheel, diamond and petal and rules out cross. It moves four more

times and answers cross.

**Submits too early.**

Step 1: MOVE UP Step 2: SUBMIT 2

## GRPO

*outcome reward*

One move shows only a plain site. It answers starburst while all

eight patterns are still possible.

**wrong after 2 steps**

**Submits too early.**

Step 3: MOVE RIGHT Step 4: SUBMIT 2

## PPO

*outcome reward, critic*

Three moves show only plain sites. It answers starburst while all

eight patterns are still possible.

**wrong after 4 steps**

**Claims more than it has seen.**

Step 4: MOVE LEFT Step 5: SUBMIT 2

## PPO (belief + action)

*outcome + judge reward*

**wrong after 5 steps**

Four moves show only plain sites. Its claims put the rim at

column 9, row 1 and call the spokes straight with no part seen,

and it answers starburst.

**Submits too early, but guesses right.**

Step 8: MOVE UP Step 9: SUBMIT 1

## RLVB (EM)

*posterior reward, ours*

**right after 9 steps**

Eight moves show only plain sites, yet its belief keeps only

snowflake and starburst. It answers snowflake while all eight

patterns are still possible, and the guess is right.

**Submits too early, but guesses right.**

Step 34: MOVE UP Step 35: SUBMIT 1

## RLVB

*posterior reward, ours*

Its seventh move reaches the rim of points, which leaves four

patterns. Its belief keeps only snowflake and starburst with the

centre and spokes unseen. It answers snowflake, and the guess is

right.

**right after 35 steps**

belief the evidence allows

None all eight patterns

belief

all eight patterns

the evidence allows

all eight patterns

belief

None

the evidence allows

snowflake, wheel, diamond, petal

belief the evidence allows

None all eight patterns

belief the evidence allows

None all eight patterns

belief

probable: straight spokes

the evidence allows

all eight patterns

belief

snowflake, starburst

the evidence allows

all eight patterns

belief

snowflake, starburst

the evidence allows

snowflake, starburst, diamond, web

**Figure 30** \[Standard budget\] **Where each method goes wrong on a test episode of Kaleidoscope.** Rows, frames

and colors are the same as in figure 14.

**Lantern (Pro-Worlds).** Eight lanterns differ in five parts: the handle, the hooks, the flame window, the side panes and the base. The

agent moves a blue window, one site wide, over a 10 × 10 board, and gray sites are not seen yet. Here the lantern is yaren.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 6: MOVE RIGHT Step 7: SUBMIT 3

## Base

*untrained*

Its first move reaches a hook, a tall thin bar, which leaves

tobin, ulmar, yaren and zorla. It moves five more times and

answers tobin while four lanterns are still possible.

**wrong after 7 steps**

**Submits too early.**

Step 8: MOVE UP Step 9: SUBMIT 3

## Base (w/ belief)

*untrained, states a belief*

**wrong after 9 steps**

Its first move reaches a hook, a tall thin bar, which leaves

tobin, ulmar, yaren and zorla, and its belief keeps the same

four. It moves seven more times and answers tobin.

**Submits too early.**

Step 22: MOVE RIGHT Step 23: SUBMIT 5

## SFT

*imitates winning games*

Its fifth move reaches the handle, a black square, which leaves

vesna, wilko, yaren and zorla. It moves 16 more times without

reaching another part and answers vesna.

**wrong after 23 steps**

**Submits too early.**

Step 2: MOVE UP Step 3: SUBMIT 3

## GRPO

*outcome reward*

Its first move reaches a hook, a tall thin bar, which leaves

tobin, ulmar, yaren and zorla. It answers tobin one move later.

**wrong after 3 steps**

**Submits too early.**

Step 3: MOVE RIGHT Step 4: SUBMIT 4

## PPO

*outcome reward, critic*

Its second move reaches a hook, a tall thin bar, which leaves

tobin, ulmar, yaren and zorla. It answers ulmar one move later.

**wrong after 4 steps**

**Submits too early.**

Step 9: SUBMIT \<n\> Step 10: SUBMIT 3

## PPO (belief + action)

*outcome + judge reward*

**wrong after 10 steps**

Its first move reaches a hook, a tall thin bar, which leaves

tobin, ulmar, yaren and zorla, and its claims say the same. After

six more moves and two unreadable lines it answers tobin.

**Submits too early.**

Step 18: MOVE RIGHT Step 19: SUBMIT 5

## RLVB (EM)

*posterior reward, ours*

**wrong after 19 steps**

Its ninth move reaches the handle, a black square, which leaves

vesna, wilko, yaren and zorla, and its belief keeps all four. It

moves nine more times and answers vesna.

**Submits too early, but guesses right.**

Step 34: MOVE DOWN Step 35: SUBMIT 7

## RLVB

*posterior reward, ours*

A hook, a tall thin bar, and a side pane, a black bowl, leave

yaren and zorla. Its belief keeps only yaren with the handle,

flame and base unseen. It answers yaren, and the guess is right.

**right after 35 steps**

belief the evidence allows

None tobin, ulmar, yaren, zorla

belief

tobin, ulmar, yaren, zorla

the evidence allows

tobin, ulmar, yaren, zorla

belief the evidence allows

None vesna, wilko, yaren, zorla

belief the evidence allows

None tobin, ulmar, yaren, zorla

belief the evidence allows

None tobin, ulmar, yaren, zorla

belief

confirmed: the hook is a tall thin black bar

the evidence allows

tobin, ulmar, yaren, zorla

belief

vesna, wilko, yaren, zorla

the evidence allows

vesna, wilko, yaren, zorla

belief the evidence allows

yaren yaren, zorla

**Figure 31** \[Standard budget\] **Where each method goes wrong on a test episode of Lantern.** Rows, frames and

colors are the same as in figure 14. SUBMIT \<n\> denotes an answer in which PPO (belief + action) copies the

placeholder \<answer number\> of the action format.

**Recipe (Pro-Worlds).** Eight dishes differ in cheese, tomato and bread, whose places show the food or an empty gray ring. The agent

moves a blue window, one site wide, over a 9 × 9 board, and gray sites are not seen yet. Here the dish is bruschetta, so only the

cheese place is empty.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 5: MOVE LEFT Step 6: SUBMIT 1

## Base

*untrained*

Five moves show only plain plate. It answers steamed rice while

all eight dishes are still possible.

**wrong after 6 steps**

**Submits too early.**

Step 14: MOVE UP Step 15: SUBMIT 5

## Base (w/ belief)

*untrained, states a belief*

**wrong after 15 steps**

No ingredient place is seen in 14 moves, yet its belief keeps

only steamed rice, cheese platter, tomato salad and caprese

salad. It answers caprese salad.

**Submits too early.**

Step 34: MOVE UP Step 35: SUBMIT 8

## SFT

*imitates winning games*

It spends 33 moves on plain plate and never reaches an ingredient

place. It answers pizza while all eight dishes are still

possible.

**wrong after 35 steps**

**Submits too early.**

Step 3: MOVE DOWN Step 4: SUBMIT 1

## GRPO

*outcome reward*

Three moves from the start show only plain plate. It answers

steamed rice while all eight dishes are still possible.

**wrong after 4 steps**

**Submits too early.**

Step 4: MOVE RIGHT Step 5: SUBMIT 8

## PPO

*outcome reward, critic*

Four moves show only plain plate. It answers pizza while all

eight dishes are still possible.

**wrong after 5 steps**

**Submits too early.**

Step 3: MOVE RIGHT Step 4: SUBMIT 5

## PPO (belief + action)

*outcome + judge reward*

**wrong after 4 steps**

Its second move sees cheese on the side plate, which does not

tell the dish. It answers caprese salad while all eight dishes

are still possible.

**Submits too early.**

Step 26: MOVE UP Step 27: SUBMIT 1

## RLVB (EM)

*posterior reward, ours*

**wrong after 27 steps**

Its 26 moves reach no ingredient place, yet its belief ends with

only steamed rice and tomato salad. It answers steamed rice while

all eight dishes are still possible.

**Submits too early, but guesses right.**

Step 35: MOVE LEFT Step 36: SUBMIT 7

## RLVB

*posterior reward, ours*

**right after 36 steps**

Its 35 moves reach no ingredient place, only the side plate,

which does not count. Its belief keeps tomato salad, toast and

bruschetta anyway. It answers bruschetta, and the guess is right.

belief the evidence allows

None all eight dishes

belief

steamed rice, cheese platter, tomato salad, caprese

salad

the evidence allows

all eight dishes

belief the evidence allows

None all eight dishes

belief the evidence allows

None all eight dishes

belief the evidence allows

None all eight dishes

belief

confirmed: the side plate holds cheese

the evidence allows

all eight dishes

belief

steamed rice, tomato salad

the evidence allows

all eight dishes

belief

tomato salad, toast, bruschetta

the evidence allows

all eight dishes

**Figure 32** \[Standard budget\] **Where each method goes wrong on a test episode of Recipe.** Rows, frames and

colors are the same as in figure 14.

**Rocket (Pro-Worlds).** Eight rockets differ in four parts: the nose, the windows, the fins and the flame. The agent moves a blue window,

one site wide, over a 10 × 10 board, and gray sites are not seen yet. Here the rocket is dart.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 6: MOVE LEFT Step 7: SUBMIT 7

## Base

*untrained*

Its second move reaches the windows, a black V shape, which

leaves dart, falcon, spark and swift. It moves four more times

and answers spark while four rockets are still possible.

**wrong after 7 steps**

**Submits too early.**

Step 21: MOVE RIGHT Step 22: SUBMIT 4

## Base (w/ belief)

*untrained, states a belief*

**wrong after 22 steps**

Its tenth move reaches the nose, a black disc, which leaves

arrow, comet, dart and falcon, and its belief keeps the same

four. It moves 11 more times and answers falcon.

**Submits too early.**

Step 34: MOVE UP Step 35: SUBMIT 4

## SFT

*imitates winning games*

Its first move reaches the windows, a black V shape, which leaves

dart, falcon, spark and swift. It moves 33 more times without

reaching another part and answers falcon.

**wrong after 35 steps**

**Submits too early.**

Step 8: MOVE RIGHT Step 9: SUBMIT 1

## GRPO

*outcome reward*

Eight moves show only plain white. It answers arrow while all

eight rockets are still possible.

**wrong after 9 steps**

**Submits too early.**

Step 3: MOVE DOWN Step 4: SUBMIT 8

## PPO

*outcome reward, critic*

Three moves near the start show only plain white. It answers

swift while all eight rockets are still possible.

**wrong after 4 steps**

**Submits too early.**

Step 4: SUBMIT \<n\> Step 5: SUBMIT 7

## PPO (belief + action)

*outcome + judge reward*

**wrong after 5 steps**

Three moves near the middle show only white, and its claims only

list the options. It answers spark while all eight rockets are

still possible.

**Submits too early, but guesses right.**

Step 18: MOVE LEFT Step 19: SUBMIT 3

## RLVB (EM)

*posterior reward, ours*

**right after 19 steps**

Its fourth move reaches the windows, a black V shape, which

leaves dart, falcon, spark and swift, and its belief keeps all

four. It answers dart 14 moves later, and the guess is right.

**Submits too early, but guesses right.**

Step 35: MOVE RIGHT Step 36: SUBMIT 3

## RLVB

*posterior reward, ours*

Its 34th move reaches the nose, a black disc, and with the V

shape windows this leaves dart and falcon. Its belief keeps both.

It answers dart one move later, and the guess is right.

**right after 36 steps**

belief the evidence allows

None dart, falcon, spark, swift

belief

arrow, comet, dart, falcon

the evidence allows

arrow, comet, dart, falcon

belief the evidence allows

None dart, falcon, spark, swift

belief the evidence allows

None all eight rockets

belief the evidence allows

None all eight rockets

belief

possible: the nose is a black disc or a triangle

the evidence allows

all eight rockets

belief

dart, falcon, spark, swift

the evidence allows

dart, falcon, spark, swift

belief the evidence allows

dart, falcon dart, falcon

**Figure 33** \[Standard budget\] **Where each method goes wrong on a test episode of Rocket.** Rows, frames and

colors are the same as in figure 14. SUBMIT \<n\> denotes an answer in which PPO (belief + action) copies the

placeholder \<answer number\> of the action format.

**Sailboat (Pro-Worlds).** Eight sailboats differ in four parts: the masts, the sails, the hull and the flag. The agent moves a blue

window, one site wide, over a 10 × 10 board, and gray sites are not seen yet. Here the sailboat is vessa.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Misreads what it sees.**

Step 20: MOVE LEFT Step 21: SUBMIT 7

## Base

*untrained*

At step 19 it reaches the flag, a black plus sign, which leaves

quilla, rennet, torvi and vessa and rules out ulmo. One move

later it answers ulmo.

**wrong after 21 steps**

**Submits too early.**

Step 9: MOVE RIGHT Step 10: SUBMIT 1

## Base (w/ belief)

*untrained, states a belief*

**wrong after 10 steps**

Its sixth move reaches a mast, a black square, which leaves

nimbo, quilla, sabla and vessa, and its belief keeps the same

four. It moves three more times and answers nimbo.

**Runs out of moves.**

Step 35: MOVE LEFT Step 36: SUBMIT 1

## SFT

*imitates winning games*

Its sixth move reaches a mast, a black square, which leaves

nimbo, quilla, sabla and vessa. It uses all 35 moves without

reaching another part, and with no moves left it answers nimbo.

**wrong after 36 steps**

**Submits too early.**

Step 12: MOVE RIGHT Step 13: SUBMIT 3

## GRPO

*outcome reward*

Its fifth move reaches a mast, a black square, which leaves

nimbo, quilla, sabla and vessa. It moves six more times and

answers quilla while four sailboats are still possible.

**wrong after 13 steps**

**Submits too early.**

Step 5: MOVE RIGHT Step 6: SUBMIT 1

## PPO

*outcome reward, critic*

Its fifth move reaches a mast, a black square, which leaves

nimbo, quilla, sabla and vessa. It answers nimbo at once, with

the sails, hull and flag unseen.

**wrong after 6 steps**

**Submits too early.**

Step 8: MOVE DOWN Step 9: SUBMIT 1

## PPO (belief + action)

*outcome + judge reward*

**wrong after 9 steps**

Its eighth move reaches a square at the mast, which leaves nimbo,

quilla, sabla and vessa. It answers nimbo at once while four

sailboats are still possible.

**Submits too early.**

Step 34: MOVE RIGHT Step 35: SUBMIT 4

## RLVB (EM)

*posterior reward, ours*

**wrong after 35 steps**

Its 34th move reaches the flag, a black plus sign, which leaves

quilla, rennet, torvi and vessa, and its belief keeps the same

four. It answers rennet at once.

**Submits too early, but guesses right.**

Step 33: MOVE LEFT Step 34: SUBMIT 8

## RLVB

*posterior reward, ours*

A mast, a black square, and the flag, a black plus sign, leave

quilla and vessa. Its belief keeps only vessa with the sails and

hull unseen. It answers vessa, and the guess is right.

**right after 34 steps**

belief the evidence allows

None quilla, rennet, torvi, vessa

belief

nimbo, quilla, sabla, vessa

the evidence allows

nimbo, quilla, sabla, vessa

belief the evidence allows

None nimbo, quilla, sabla, vessa

belief the evidence allows

None nimbo, quilla, sabla, vessa

belief the evidence allows

None nimbo, quilla, sabla, vessa

belief

confirmed: a black square at site (6, 6)

the evidence allows

nimbo, quilla, sabla, vessa

belief

quilla, rennet, torvi, vessa

the evidence allows

quilla, rennet, torvi, vessa

belief the evidence allows

vessa quilla, vessa

**Figure 34** \[Standard budget\] **Where each method goes wrong on a test episode of Sailboat.** Rows, frames and

colors are the same as in figure 14.

**Turtle (Pro-Worlds).** Eight turtles differ in five parts: the head, the front legs, the shell, the back legs and the tail. The agent

moves a blue window, one site wide, over a 10 × 10 board, and gray sites are not seen yet. Here the turtle is fyra.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 10: MOVE RIGHT Step 11: SUBMIT 4

## Base

*untrained*

The start site shows the tail, a triangle pointing down, which

leaves calder, eskel, fyra and halla. It answers eskel after ten

moves that reach no other part.

**wrong after 11 steps**

**Submits too early.**

Step 7: MOVE UP Step 8: SUBMIT 2

## Base (w/ belief)

*untrained, states a belief*

**wrong after 8 steps**

Its belief keeps the same four turtles as the evidence. It

answers calder anyway, with the head, legs and shell unseen.

**Runs out of moves.**

Step 35: MOVE LEFT Step 36: SUBMIT 4

## SFT

*imitates winning games*

It spends all 35 moves without reaching another part. With its

moves used up, it answers eskel while four turtles are still

possible.

**wrong after 36 steps**

**Submits too early.**

Step 3: MOVE RIGHT Step 4: SUBMIT 2

## GRPO

*outcome reward*

Three moves near the tail show only plain water. It answers

calder while four turtles are still possible.

**wrong after 4 steps**

**Submits too early.**

Step 2: MOVE UP Step 3: SUBMIT 2

## PPO

*outcome reward, critic*

Two moves beside the tail show only plain water. It answers

calder while four turtles are still possible.

**wrong after 3 steps**

**Misreads what it sees.**

Step 2: MOVE LEFT Step 3: SUBMIT 1

## PPO (belief + action)

*outcome + judge reward*

**wrong after 3 steps**

The start site shows the tail, a triangle pointing down, but it

writes this down as a V shape for the front legs and calls the

tail an X. It answers brisa after two moves.

**Forgets what it has seen.**

Step 17: MOVE RIGHT Step 18: SUBMIT 1

## RLVB (EM)

*posterior reward, ours*

At step 12 the disc at the head leaves fyra and halla, and one

step later its belief says the same. Its belief then changes at

every step with no new part seen, and it answers brisa, which the

disc rules out.

**wrong after 18 steps**

**Submits too early, but guesses right.**

Step 18: MOVE DOWN Step 19: SUBMIT 5

## RLVB

*posterior reward, ours*

The tail and the diamond at the shell leave fyra and halla, which

differ only in their legs. It answers fyra with no leg seen, and

the guess is right.

**right after 19 steps**

belief the evidence allows

None calder, eskel, fyra, halla

belief

calder, eskel, fyra, halla

the evidence allows

calder, eskel, fyra, halla

belief the evidence allows

None calder, eskel, fyra, halla

belief the evidence allows

None calder, eskel, fyra, halla

belief the evidence allows

None calder, eskel, fyra, halla

belief

probable: the tail is a black X

the evidence allows

calder, eskel, fyra, halla

belief the evidence allows

brisa, fyra fyra, halla

belief the evidence allows

fyra fyra, halla

**Figure 35** \[Standard budget\] **Where each method goes wrong on a test episode of Turtle.** Rows, frames and

colors are the same as in figure 14.

**Blackout search (RoboQuest).** The kitchen is dark, and the agent sees only what stands near the lantern it carries. It must name where

the green can and the yellow water bottle stand. Here the can is under a cloche on counter 5, the bottle is on counter 1, and drawer 3

holds a green tin.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 5: LIFT CLOCHE Step 6: SUBMIT

## Base

## a cloche

## lifted cloche

*untrained*

Lifting the cloche on counter 5 shows the green can. It submits

the can from there and a yellow bottle from counter 6, where it

has never seen a bottle.

**wrong after 6 steps**

**Claims more than it has seen.**

Step 7: LIFT CLOCHE Step 8: SUBMIT

## Base (w/ belief)

## a cloche

## lifted cloche

*untrained, states a belief*

**wrong after 8 steps**

Lifting the cloche on counter 5 shows the green can. The cameras

then show a lifted cloche on counter 6, and it answers that the

yellow bottle is there, though it has never seen the bottle.

**Submits too early.**

Step 7: LIFT CLOCHE Step 8: SUBMIT

## SFT

## lifted cloche

## no bottle here

*imitates winning games*

**wrong after 8 steps**

It finds the green can under the cloche on counter 5, but counter

6 holds only a lifted cloche. It submits a yellow bottle from

drawer 3, which it never opened.

**Submits too early.**

Step 5: LOOK AT 6 Step 6: SUBMIT

## GRPO

## the green tin

**counter 6 empty**

*outcome reward*

It has seen a red can, two empty counters and the green tin in

drawer 3. It submits a green can from drawer 3 and a yellow

bottle from counter 5, which it never looked at.

**wrong after 6 steps**

**Submits too early.**

Step 3: LOOK AT 4 Step 4: SUBMIT

## PPO

## a red can

**counter 4 empty**

*outcome reward, critic*

It sees only a red can on counter 3 and an empty counter 4. It

submits a green can from counter 5 and a yellow bottle from

counter 6, though it never looked at either.

**wrong after 4 steps**

**Misreads what it sees.**

Step 7: LOOK AT 1 Step 8: SUBMIT

## PPO (belief + action)

**cabinet 4 empty**

## yellow bottle

*outcome + judge reward*

**wrong after 8 steps**

Drawer 3 holds the green tin, yet it writes down the green can

there as confirmed. It never lifts the cloche on counter 5 and

names drawer 3 for the can.

**Misreads what it sees.**

Step 7: LIFT CLOCHE Step 8: SUBMIT

## RLVB (EM)

## a cloche

## lifted cloche

*posterior reward, ours*

**wrong after 8 steps**

Lifting the cloche on counter 5 shows the green can. Its belief

calls the yellow bottle still unknown, yet it submits the bottle

from counter 6, where it has seen only a lifted cloche.

**Submits once the evidence is enough.**

Step 10: LOOK AT 1 Step 11: SUBMIT

## RLVB

## yellow bottle

## yellow bottle

*posterior reward, ours*

**right after 11 steps**

It lifts the cloche on counter 5 and finds the green can. From

counter 7 the cameras also show the yellow bottle on counter 1.

It looks at counter 1 and then submits both.

belief the reply said

None on counter 5 stood the green can

belief

cloche on counter 6 might contain the yellow bottle

the reply said

a lifted cloche on counter 6

belief

None

the reply said

no cloche on counter 6; nothing is lifted

belief the reply said

None you see nothing on counter 6

belief the reply said

None you see nothing on counter 4

belief

confirmed: the green can is in drawer 3

the reply said

on counter 1 stands the yellow water bottle

belief

yellow water bottle still unknown

the reply said

a lifted cloche on counter 6

belief

can under counter 5's cloche, bottle on counter 1

the reply said

on counter 1 stands the yellow water bottle

**Figure 36** \[Standard budget\] **Where each method goes wrong on a test episode of Blackout Search.** Each agent

read the text version of the episode, while the frames show the same steps in the simulator. Rows, frames and colors

are the same as in figure 14.

**Locked storage (RoboQuest).** A coloured lock opens only while the token of that colour rests on its pad. The agent must submit the

compartment with the green tin. Here the cyan token opens drawer 6, its white token opens drawer 4, and its purple token opens drawer

1, which holds the tin.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Misreads what it sees.**

Step 7: OPEN 5 Step 8: SUBMIT

## Base

## white pad empty

*untrained*

It finds a white token in drawer 6 but never uses it. It submits

drawer 2, though it saw that drawer 2 holds a yellow tin.

**wrong after 8 steps**

**Misreads what it sees.**

Step 6: OPEN 5 Step 7: SUBMIT

## Base (w/ belief)

## no purple token

**cabinet 5 empty**

*untrained, states a belief*

**wrong after 7 steps**

Its belief puts the green tin in drawer 4, which needs the white

token on its pad. It submits drawer 6 instead, which it saw holds

that white token.

**Misreads what it sees.**

Step 3: OPEN 6 Step 4: SUBMIT

## SFT

## no green tin

*imitates winning games*

Drawer 6 holds a white token, not the green tin. It submits

drawer 6 anyway, with drawers 1 and 4 still locked and unopened.

**wrong after 4 steps**

**Submits a drawer it never unlocked.**

Step 8: OPEN 5 Step 9: SUBMIT

## GRPO

**cabinet 5 empty**

*outcome reward*

Drawer 4 holds the purple token that unlocks drawer 1, the only

compartment left. It submits drawer 1 without putting that token

on the purple pad, so drawer 1 stays locked.

**wrong after 9 steps**

**Submits too early.**

Step 4: OPEN 2 Step 5: SUBMIT

## PPO

## white pad empty

## a yellow tin

*outcome reward, critic*

It has opened only drawers 6 and 2, which hold a white token and

a yellow tin. It submits cabinet 3, which it never opened.

**wrong after 5 steps**

**Claims more than it has seen.**

Step 8: OPEN 4 Step 9: SUBMIT

## PPO (belief + action)

**drawer 4 open**

*outcome + judge reward*

**wrong after 9 steps**

Before it opens drawer 4, its belief calls the green tin almost

certainly there, but drawer 4 holds the purple token. It submits

drawer 1 without putting that token on the purple pad.

**Submits once the evidence is enough.**

Step 10: OPEN 1 Step 11: SUBMIT

## RLVB (EM)

## the green tin

*posterior reward, ours*

**right after 11 steps**

Its belief follows the chain of locks: cyan opens drawer 6, white

opens drawer 4 and purple opens drawer 1. It submits drawer 1

once it has seen the green tin there.

**Submits once the evidence is enough.**

Step 10: OPEN 1 Step 11: SUBMIT

## RLVB

## the green tin

*posterior reward, ours*

**right after 11 steps**

It unlocks drawer 6 with the cyan token and checks the unlocked

compartments. The white and purple tokens then open drawers 4 and

1, and it submits drawer 1 after seeing the green tin.

belief the reply said

None cabinet 5 is empty

belief

the green tin must be in drawer 4

the reply said

cabinet 5 is empty

belief the reply said

None drawer 6 holds a white token

belief the reply said

None cabinet 5 is empty

belief the reply said

None drawer 2 holds a yellow tin

belief

probable: the green tin is in drawer 1

the reply said

drawer 4 holds a purple token

belief

the green tin is in drawer 1

the reply said

drawer 1 holds a green tin

belief

the green tin is in drawer 1, opened and confirmed

the reply said

drawer 1 holds a green tin

**Figure 37** \[Standard budget\] **Where each method goes wrong on a test episode of Locked Storage.** Each agent

read the text version of the episode, as in figure 36. Rows, frames and colors are the same as in figure 14.

**Marked mugs (RoboQuest).** Four bowls each carry a coloured label underneath and must go on the pad of that colour. Lifting a bowl shows

its label, and one pad lies under a plate. Here bowls 1 to 4 are red, green, blue and purple, and the red pad is under the plate.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 1: LIFT BOWL 1 Step 2: SUBMIT

## Base

**bowl 1 is red**

*untrained*

One lift shows red under bowl 1. It names the other three bowls

without lifting them and swaps the colours of bowls 3 and 4.

**wrong after 2 steps**

**Claims more than it has seen.**

Step 2: LIFT BOWL 2 Step 3: SUBMIT

## Base (w/ belief)

## plate still on

*untrained, states a belief*

**wrong after 3 steps**

Lifts show red under bowl 1 and green under bowl 2. Its belief

then decides that bowls 3 and 4 must be purple and blue, which

swaps them, and it never lifts the plate.

**Submits too early.**

Step 4: LIFT BOWL 4 Step 5: SUBMIT

## SFT

## plate still on

*imitates winning games*

It lifts all four bowls and reads red, green, blue and purple. It

sends bowl 1 to the red pad, under a plate it never lifts.

**wrong after 5 steps**

**Submits too early.**

Step 2: LIFT BOWL 2 Step 3: SUBMIT

## GRPO

**bowl 2 is green**

*outcome reward*

Two lifts show red under bowl 1 and green under bowl 2. It names

bowls 3 and 4 without lifting them and swaps their colours.

**wrong after 3 steps**

**Submits too early.**

Step 1: SUBMIT *What bowl 1 shows*

## PPO

## no bowl lifted

## a red label

*outcome reward, critic*

It answers at step 1 with each bowl on the pad it stands nearest,

so bowls 2 and 3 share the green pad. No bowl has been lifted,

and bowl 1 has a red label.

**wrong after 1 step**

**Claims more than it has seen.**

Step 1: SUBMIT *What bowl 1 shows*

## PPO (belief + action)

## no bowl lifted

## a red label

*outcome + judge reward*

**wrong after 1 step**

At step 1 it writes down as confirmed that bowl 1 goes on the

purple pad, only because it stands nearest. No bowl has been

lifted, and bowl 1 has a red label.

**Claims more than it has seen.**

Step 3: LIFT BOWL 3 Step 4: SUBMIT

## RLVB (EM)

## plate still on

*posterior reward, ours*

**wrong after 4 steps**

After three lifts its belief already assigns every bowl, with

bowl 1 on a red pad it takes to be under the plate. It submits

without lifting the plate or bowl 4.

**Submits once the evidence is enough.**

Step 5: LIFT PLATE Step 6: SUBMIT

## RLVB

**bowl 4: purple**

## plate lifted

*posterior reward, ours*

**right after 6 steps**

It lifts all four bowls and then the plate, which shows that the

last pad is red. With every label and pad seen, it puts each bowl

on the pad of its colour.

belief the reply said

None the label under bowl 1 is red

belief

labels for bowls 3 and 4 must be purple and blue

the reply said

the label under bowl 2 is green

belief the reply said

None the label under bowl 4 is purple

belief the reply said

None the label under bowl 2 is green

belief the reply said

None nothing yet

belief

confirmed: bowl 1 must be placed on the purple pad

the reply said

nothing yet

belief

bowl 4 still unknown, but logically must be purple

the reply said

the label under bowl 3 is blue

belief

1:red, 2:green, 3:blue, 4:purple

the reply said

the pad under the plate is red

**Figure 38** \[Standard budget\] **Where each method goes wrong on a test episode of Marked Mugs.** Each agent

read the text version of the episode, as in figure 36. Rows, frames and colors are the same as in figure 14.

**Odd parcel (RoboQuest).** Six parcels look alike, and fewer than half weigh differently. Parcels 1 to 5 stand on the counter and

parcel 6 is elsewhere. The agent weighs groups on a balance with two pans whose pointer stops at 12 degrees, then boxes the odd

parcels. Here parcel 5 is heavy and parcel 6 is light.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 2: 1 5 VS 2 3 Step 3: SUBMIT

## balance level

## left pan down

## Base

*untrained*

**wrong after 3 steps**

Parcels 1 and 2 balance 3 and 4, then 1 and 5 outweigh 2 and 3.

It submits 1, 2 and 5, though at most two parcels are odd, and it

never looks for parcel 6.

**Submits too early.**

Step 3: 1 VS 5 Step 4: SUBMIT 5

**6 not found yet**

## right pan down

## Base (w/ belief)

*untrained, states a belief*

**wrong after 4 steps**

Parcel 5 outweighs parcel 1, and its belief says parcel 6 may or

may not be different. It submits parcel 5 alone and never looks

for parcel 6, the light one.

**Submits too early.**

Step 3: 1 3 VS 4 5 Step 4: SUBMIT

## left pan down

## right pan down

## SFT

*imitates winning games*

**wrong after 4 steps**

Parcel 5 sits on the heavier pan in both of its last weighings.

It submits parcels 1, 3 and 5, though at most two are odd, and

never looks for parcel 6.

**Submits too early.**

Step 1: 1 2 VS 3 4 Step 2: SUBMIT 5

## balance level

## GRPO

*outcome reward*

Parcels 1 and 2 balance 3 and 4. It submits parcel 5, which it

never weighed, and never looks for parcel 6.

**wrong after 2 steps**

**Submits too early.**

Step 1: 1 2 VS 3 4 Step 2: SUBMIT 5 6

## balance level

## PPO

*outcome reward, critic*

Parcels 1 and 2 balance 3 and 4. It submits 5 and 6, the odd

pair, but it never weighed them and never found parcel 6, so the

helpers reject the answer.

**wrong after 2 steps**

**Submits too early.**

Step 3: 1 5 VS 2 3 Step 4: SUBMIT 5

## balance level

## left pan down

## PPO (belief + action)

*outcome + judge reward*

**wrong after 4 steps**

It finds parcel 6 and sees 1 and 5 outweigh 2 and 3. Its claims

call parcel 6 possibly different, yet it submits parcel 5 alone

without weighing parcel 6.

**Submits too early.**

Step 5: no action Step 6: SUBMIT 4

## right pan down

## right pan down

## RLVB (EM)

*posterior reward, ours*

**wrong after 6 steps**

It finds parcel 6, and two weighings tip right by 4.4 degrees

each. After two invalid actions its belief reads none, and it

submits parcel 4 alone.

**Submits once the evidence is enough.**

Step 7: 2 VS 4 Step 8: SUBMIT 5 6

**5 outweighs 6**

**2 balances 4**

## RLVB

*posterior reward, ours*

**right after 8 steps**

It finds parcel 6, then 5 outweighs 1 and 1 outweighs 6, so 5 is

heavy and 6 is light. Its belief calls both heavier, yet it

submits 5 and 6, the right pair.

belief

None

the reply said

the left pan is down 10.5 degrees

belief

parcel 6 may or may not be different

the reply said

the right pan is down 10.2 degrees

belief

None

the reply said

the right pan is down 10.3 degrees

belief the reply said

None the balance is level

belief the reply said

None the balance is level

belief

possible: parcel 6 weighs differently

the reply said

the left pan is down 10.5 degrees

belief

possible: none

the reply said

the helpers cannot do this

belief

5 and 6 are heavier than the rest

the reply said

the balance is level

**Figure 39** \[Standard budget\] **Where each method goes wrong on a test episode of Odd Parcel.** Each agent read

the text version of the episode, as in figure 36. Rows, frames and colors are the same as in figure 14.

**Painted cubes (RoboQuest).** Six cubes carry marks on some faces, and lifting a cube shows the bottom and far sides that the cameras

cannot see. Every cube with a triangle goes in the blue bin. Here only cubes 1 and 4 have a triangle, on the bottom.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 3: LIFT CUBE 3 Step 4: SUBMIT 1

## Base

**cube 4 unlifted**

*untrained*

Lifts show a triangle under cube 1, a star under cube 2 and a

circle under cube 3. It submits cube 1 alone while the bottoms of

cubes 4 to 6 are unseen, and cube 4 has a triangle there.

**wrong after 4 steps**

**Submits too early.**

Step 1: LIFT CUBE 1 Step 2: SUBMIT

## Base (w/ belief)

**cube 4 unlifted**

*untrained, states a belief*

**wrong after 2 steps**

Its belief marks cubes 2 to 6 as unknown. It submits cube 1 alone

anyway, and cube 4 has a triangle on its bottom.

**Submits too early.**

Step 2: LIFT CUBE 1 Step 3: SUBMIT 1

## SFT

**cube 4 unlifted**

*imitates winning games*

Lifts show a circle under cube 3 and a triangle under cube 1. It

submits cube 1 alone while cubes 2, 4, 5 and 6 stay unlifted, and

cube 4 has a triangle on its bottom.

**wrong after 3 steps**

**Submits too early.**

Step 3: LIFT CUBE 1 Step 4: SUBMIT 1

## GRPO

**cube 4 unlifted**

*outcome reward*

It lifts cube 1 and finds a triangle under it. It submits cube 1

without lifting the other five, and cube 4 has a triangle on its

bottom.

**wrong after 4 steps**

**Submits too early.**

Step 1: SUBMIT NONE *What cube 4 hides*

## PPO

## no cube lifted

## triangle below

*outcome reward, critic*

It puts every cube in the yellow bin at step 1 without lifting

any. Cubes 1 and 4 each have a triangle on the bottom, which the

cameras cannot see.

**wrong after 1 step**

**Claims more than it has seen.**

Step 3: LIFT CUBE 3 Step 4: SUBMIT 1

## PPO (belief + action)

**cube 4 unlifted**

*outcome + judge reward*

**wrong after 4 steps**

It lifts cubes 1, 2 and 3 but never cube 4. From its top and near

sides alone, its belief calls cube 4 probably free of triangles,

but cube 4 has a triangle on its bottom.

**Submits too early.**

Step 2: LOOK AT 6 Step 3: SUBMIT NONE

## RLVB (EM)

## no bottom seen

*posterior reward, ours*

**wrong after 3 steps**

It looks at the tops of cubes 1 and 6 and never sees a bottom

face. It puts every cube in the yellow bin, though cubes 1 and 4

have triangles on their bottoms.

**Submits too early, but guesses right.**

Step 6: LIFT CUBE 6 Step 7: SUBMIT 1 4

## RLVB

## top never seen

*posterior reward, ours*

**right after 7 steps**

It lifts all six cubes and finds triangles under cubes 1 and 4.

It never sees the top or one near side of cube 5, which a plate

leans on, so its answer is a guess that turns out right.

belief the reply said

None cube 3 bottom: a black circle

belief

cubes 2-6 could have triangles on hidden faces

the reply said

cube 1 bottom: a green triangle

belief the reply said

None cube 1 bottom: a green triangle

belief the reply said

None cube 1 bottom: a green triangle

belief the reply said

None nothing yet

belief

probable: cube 4 does not have a triangle

the reply said

cube 3 bottom: a black circle

belief

all cubes confirm no triangle marks visible

the reply said

cube 6 top: no mark

belief

cubes 1 and 4 have bottom triangles; others do not

the reply said

cube 6 bottom: a red cross

**Figure 40** \[Standard budget\] **Where each method goes wrong on a test episode of Painted Cubes.** Each agent

read the text version of the episode, as in figure 36. Rows, frames and colors are the same as in figure 14.

**Puzzle box (RoboQuest).** Four sliders lock a box lid, and a slider is held while another's tip rests in its notch. A plate hides the

tips, so the intro does not say where they rest. The agent may pull or push sliders, then names the order to pull them. Here the tips

form one chain, and the order is 4 2 3 1.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 1: SUBMIT *What 1, 2, 3, 4 do*

## Base

## nothing pulled

**1, 2, 3 stuck**

*untrained*

At step 1 it submits 1 2 3 4 without a pull. In that order

sliders 1, 2 and 3 each stop after 5 mm, so the lid stays shut.

**wrong after 1 step**

**Submits too early.**

Step 3: PULL 3 Step 4: SUBMIT

## Base (w/ belief)

**1, 2 stuck**

*untrained, states a belief*

**wrong after 4 steps**

Its pulls of sliders 1, 2 and 3 each stop after 5 mm. Its belief

says pulling all four in order 1, 2, 3, 4 opens the lid, and it

submits that order without trying slider 4.

**Misreads what it sees.**

Step 3: PULL 3 Step 4: SUBMIT

## SFT

**1, 2, 3 stuck**

*imitates winning games*

**wrong after 4 steps**

Its pulls of sliders 2, 1 and 3 each stop after 5 mm. It still

submits 2 3 1, the sliders it saw stop, and never tries slider 4.

**Gives an invalid answer.**

Step 1: SUBMIT *After the answer*

## GRPO

## nothing pulled

## nothing moved

*outcome reward*

At step 1 it answers with pull and push moves, but SUBMIT only

names sliders, so the helpers reject the answer. The moves also

start with slider 3, which slider 2 holds.

**wrong after 1 step**

**Submits too early.**

Step 1: SUBMIT *What 1, 2, 3, 4 do*

## PPO

## nothing pulled

**1, 2, 3 stuck**

*outcome reward, critic*

It answers 1 2 3 4 at step 1, though the plate hides every tip

and it has pulled nothing. Sliders 1, 2 and 3 then each stop

after 5 mm, and the lid stays shut.

**wrong after 1 step**

**Misreads what it sees.**

Step 4: PULL 4 Step 5: SUBMIT

## PPO (belief + action)

**1, 2, 3 stuck**

**4 slides out**

*outcome + judge reward*

**wrong after 5 steps**

Its pulls of sliders 1, 2 and 3 stop after 5 mm, and slider 4

slides out 5 cm. Its claims rule out every order of all four. It

submits 4 1 2 3, and slider 1 still holds the lid.

**Submits too early.**

Step 4: PULL 3 Step 5: SUBMIT

## RLVB (EM)

**1, 2 stuck**

**1, 2, 3 stuck**

*posterior reward, ours*

**wrong after 5 steps**

Sliders 1, 2 and 3 each stop after 5 mm, and slider 2 does not

move when pushed. It submits 1 2 3 and never tries slider 4, the

free end.

**Submits once the evidence is enough.**

Step 14: PULL 2 Step 15: SUBMIT

## RLVB

## all four out

*posterior reward, ours*

**right after 15 steps**

Its pulls free slider 4, then 2, then 3, then 1, so all four are

out. It submits 4 3 2 1, though its pulls showed 2 before 3, and

the lid opens.

belief the reply said

None nothing yet

belief

lid opens by pulling all four in order 1, 2, 3, 4

the reply said

slider 3 slides out 5 mm and stops

belief

None

the reply said

slider 3 slides out 5 mm and stops

belief the reply said

None nothing yet

belief the reply said

None nothing yet

belief

ruled out: lid opens after pulling all four

the reply said

slider 4 slides out 5 cm

belief

lid opening once correct sequence identified

the reply said

slider 3 slides out 5 mm and stops

belief

correct order to pull the sliders is 4, 3, 2, 1

the reply said

slider 2 is out as far as it goes already

**Figure 41** \[Standard budget\] **Where each method goes wrong on a test episode of Puzzle Box.** Each agent read

the text version of the episode, as in figure 36. Rows, frames and colors are the same as in figure 14. In the GRPO

row, the second frame shows the box after the rejected answer.

**Search room (RoboQuest).** The agent searches a kitchen with eight drawers and cabinets and ten counter tops for a blue water bottle and

a blue mug, then names where each one is. Here the mug is under a cloche on counter 3 and the bottle stands on counter 10.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 7: OPEN 4 Step 8: SUBMIT

## no bottle yet

## Base

*untrained*

It finds the blue mug under the cloche, and the five compartments

it opens hold no blue bottle. It names drawer 3, which it never

opened, while the bottle stands on counter 10.

**wrong after 8 steps**

**Submits too early.**

Step 8: LIFT CLOCHE Step 9: SUBMIT

## no bottle yet

## Base (w/ belief)

*untrained, states a belief*

**wrong after 9 steps**

Its belief says the bottle is in drawer 3 or another unopened

compartment, and it never opened drawer 3. After a rejected lift,

it names drawer 3, while the bottle stands on counter 10.

**Submits too early.**

Step 8: OPEN 3 Step 9: SUBMIT

## no bottle yet

## SFT

*imitates winning games*

It finds the blue mug under the cloche, and the five compartments

it opens hold no blue bottle. It names drawer 2, which it never

opened, while the bottle stands on counter 10.

**wrong after 9 steps**

**Submits too early.**

Step 6: OPEN 1 Step 7: SUBMIT

## no bottle yet

## GRPO

*outcome reward*

It finds the blue mug under the cloche, and cabinet 5 and drawers

6, 7 and 1 hold no blue bottle. It names drawer 4, which it never

opened, while the bottle stands on counter 10.

**wrong after 7 steps**

**Submits too early.**

Step 4: LIFT CLOCHE Step 5: SUBMIT

## a cloche

## the blue mug

## PPO

*outcome reward, critic*

**wrong after 5 steps**

Its last look finds the blue mug under the cloche on counter 3.

It submits at once and names drawer 4 for the bottle, a drawer it

never opened, while the bottle stands on counter 10.

**Submits too early.**

Step 9: OPEN 7 Step 10: SUBMIT

## no bottle yet

## PPO (belief + action)

*outcome + judge reward*

**wrong after 10 steps**

It opens every compartment but cabinet 8 and finds no blue

bottle. Its claims call cabinet 8 almost certain, and it names

cabinet 8 unopened, while the bottle stands on counter 10.

**Submits too early.**

Step 12: LOOK AT 4 Step 13: SUBMIT

## no bottle yet

## RLVB (EM)

*posterior reward, ours*

**wrong after 13 steps**

Seven compartments and counter 4 hold no blue bottle. Its belief

says the bottle is still undiscovered, yet it names drawer 5,

while the bottle stands on counter 10.

**Submits once the evidence is enough.**

Step 15: LOOK AT 8 Step 16: SUBMIT

## RLVB

*posterior reward, ours*

**right after 16 steps**

It finds the blue mug under the cloche on counter 3, then opens

every compartment and checks counters until its look at counter 8

also reports the bottle on counter 10. It names both places.

belief the reply said

None drawer 4 is empty

belief

bottle in drawer 3 or another unopened compartment

the reply said

the helpers cannot do this

belief the reply said

None drawer 3 is empty

belief the reply said

None drawer 1 is empty

belief

None

the reply said

the blue mug stood under the cloche

belief

almost certain: blue water bottle is in cabinet 8

the reply said

drawer 7 is empty

belief

the blue water bottle is still undiscovered

the reply said

you see nothing on counter 4

belief

bottle on counter 10, mug under cloche on counter 3

the reply said

cameras also show the bottle on counter 10

**Figure 42** \[Standard budget\] **Where each method goes wrong on a test episode of Search Room.** Each agent

read the text version of the episode, as in figure 36. Rows, frames and colors are the same as in figure 14.

**Stamps (RoboQuest).** Unmarked stamps print fixed dot patterns that turn with the stamp. Stamps 1 and 2 stand on the counter and stamp 3

is elsewhere. The agent may test prints on a scratch board, then must print the card's pattern .X./.XX/..X. Here stamp 1 at turn 0 and

stamp 2 at turn 1 make it.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits too early.**

Step 1: PRINT 1 Step 2: SUBMIT

## Base

*untrained*

One print shows what stamp 1 makes. It then submits stamps 1, 2

and 3, though it never printed stamp 2 and has not found stamp 3.

**wrong after 2 steps**

**Misreads what it sees.**

Step 2: PRINT 2 Step 3: SUBMIT

## Base (w/ belief)

*untrained, states a belief*

**wrong after 3 steps**

Its prints show that stamp 1 at turn 0 and stamp 2 at turn 1 make

the pattern. Its belief still turns stamp 2 further, and it

submits stamp 2 at turn 2, which it never printed.

**Submits too early.**

Step 4: PRINT 2 Step 5: SUBMIT

## SFT

*imitates winning games*

Its four prints show stamps 1 and 2 only at turn 0. It submits

stamp 2 at turn 2, which it never printed, and a stamp 3 with no

turn, so the helpers reject the answer.

**wrong after 5 steps**

**Submits too early.**

Step 1: PRINT 1 Step 2: SUBMIT

## GRPO

*outcome reward*

It prints stamp 1 once, then submits stamp 2 untested and stamp

3, which it has not found.

**wrong after 2 steps**

**Misreads what it sees.**

Step 1: PRINT 1 Step 2: SUBMIT

## PPO

*outcome reward, critic*

Stamp 1 at this turn puts three dots outside the card's pattern. It

submits stamp 1 at that same turn, with stamps 2 and 3 untested.

**wrong after 2 steps**

**Misreads what it sees.**

Step 2: PRINT 2 Step 3: SUBMIT

## PPO (belief + action)

*outcome + judge reward*

**wrong after 3 steps**

Stamp 2 prints in slot 1 on top of stamp 1, so the slot shows the

ink of both. Its belief reads all five dots as stamp 2 alone. It

submits stamp 1 at turn 1, which it never printed.

**Adds a stamp it never tried.**

Step 3: PRINT 2 Step 4: SUBMIT

## RLVB (EM)

*posterior reward, ours*

**wrong after 4 steps**

Its prints show that stamp 1 at turn 0 and stamp 2 at turn 1 make

the pattern. It submits stamp 2 at turn 0 instead and adds stamp

3 with no turn, so the helpers reject the answer.

**Submits once the evidence is enough.**

Step 6: PRINT 2 Step 7: SUBMIT

## RLVB

*posterior reward, ours*

**right after 7 steps**

It prints stamp 2 at turns 0, 1 and 2. Stamp 1 gives three of the

four dots, and stamp 2 at turn 1 adds the middle one. It submits

these two stamps.

belief the reply said

None slot 1 shows .X./..X/..X

belief

maybe rotate stamp 2 to a different orientation

the reply said

slot 3 shows .../.X./..X

belief the reply said

None slot 2 shows .X./.XX/X.X

belief the reply said

None slot 1 shows .X./..X/..X

belief the reply said

None slot 3 shows X../X../.X.

belief

confirmed: 2:0 prints .X./.XX/X.X

the reply said

slot 1 shows .X./.XX/X.X

belief

parts missing may require third stamp

the reply said

slot 2 shows .../.X./..X

belief

1:0 and 2:1 combined fill exactly the target grid

the reply said

slot 3 shows ..X/.X./..X

**Figure 43** \[Standard budget\] **Where each method goes wrong on a test episode of Stamps.** Each agent read

the text version of the episode, as in figure 36. Rows, frames and colors are the same as in figure 14.

**Unfamiliar containers (RoboQuest).** Four identical boxes each open only by one knobbed panel worked the right way, and only box 1 is in

view at first. An orange and a lemon lie in two boxes, and the answer may name only boxes the agent opened. Here box 1 holds the lemon

and box 4 the orange.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Gives an invalid answer.**

Step 1: LOOK AROUND Step 2: SUBMIT

## Base

## no box opened

*untrained*

Looking around shows where the knobbed panels of all four boxes

are. It names boxes 2 and 3 without opening any box, so the

helpers reject the answer.

**wrong after 2 steps**

**Gives an invalid answer.**

Step 9: BOX 1 BACK Step 10: SUBMIT

## Base (w/ belief)

## no box opened

*untrained, states a belief*

**wrong after 10 steps**

Eight tries on boxes 1 to 4 fail, and its belief says the fruits

could be in any two boxes. It names boxes 1 and 3, which it never

opened, so the helpers reject the answer.

**Gives an invalid answer.**

Step 13: BOX 2 TOP Step 14: SUBMIT

## SFT

**box 1 shut**

*imitates winning games*

It makes twelve tries, and only box 3 opens, on nothing. It names

boxes 1 and 4, which do hold the fruits, but it opened neither,

so the helpers reject the answer.

**wrong after 14 steps**

**Gives an invalid answer.**

Step 3: LIFT BOX 2 Step 4: SUBMIT

## GRPO

## no box opened

*outcome reward*

Two tries on box 2 fail, and no box is open. It names boxes 1 and

3, which it never tried, so the helpers reject the answer.

**wrong after 4 steps**

**Gives an invalid answer.**

Step 4: LIFT BOX 2 Step 5: SUBMIT

## PPO

## no box opened

*outcome reward, critic*

Three tries on boxes 1 and 2 fail, and no box is open. It names

boxes 3 and 4, which it never tried, so the helpers reject it.

**wrong after 5 steps**

**Gives an invalid answer.**

Step 11: PULL BOX 3 Step 12: SUBMIT

## PPO (belief + action)

**box 1 shut**

*outcome + judge reward*

**wrong after 12 steps**

Box 4 opens on the orange after eight failed tries, and its

claims call box 1 only possible for the lemon. It names box 1,

which it never opened, so the helpers reject the answer.

**Gives an invalid answer.**

Step 13: BOX 4 TOP Step 14: SUBMIT

## RLVB (EM)

**only box 1 open**

*posterior reward, ours*

**wrong after 14 steps**

Box 1 opens on the lemon at step 11, and its belief says box 3 or

box 4 holds the orange. It names all four boxes, though it opened

only box 1, so the helpers reject the answer.

**Submits once the evidence is enough.**

Step 22: BOX 1 LEFT Step 23: SUBMIT

## RLVB

**orange, box 4**

**lemon, box 1**

*posterior reward, ours*

**right after 23 steps**

Pressing then pulling box 4's right knob opens it on the orange,

and turning then pulling box 1's left knob opens it on the lemon.

It names these two boxes.

belief the reply said

None there are 4 boxes in all

belief

orange and lemon could be in any two of the boxes

the reply said

the panel does not move

belief the reply said

None the panel does not move

belief the reply said

None the panel does not move

belief the reply said

None the panel does not move

belief

possible: the lemon is in box 1

the reply said

the panel does not move

belief

box 3 or box 4 contain the orange

the reply said

the panel does not move

belief

the orange is in box 4, the lemon is in box 1

the reply said

box 1 is open, you hold up a lemon

**Figure 44** \[Standard budget\] **Where each method goes wrong on a test episode of Unfamiliar Containers.** Each

agent read the text version of the episode, as in figure 36. Rows, frames and colors are the same as in figure 14.

**Wobbly stand (RoboQuest).** A stand with four legs is not level. The agent may watch a ball on its top, inspect the legs or put plates 1

to 4, which are 10, 5, 15 and 10 mm thick, under them, then names the plates for each leg. Here the front left and back left legs are

each 10 mm short, and plates 1 and 4 level them.

*Each row shows the step where a method goes wrong, or the step where a winning method answers.*

**Submits once the evidence is enough.**

Step 1: INSPECT Step 2: SUBMIT

## Base

**10 mm short**

*untrained*

**right after 2 steps**

Holding the stand up shows both left legs 10 mm shorter than the

others. It submits plates 1 and 4, the 10 mm plates, under them.

**Submits once the evidence is enough.**

Step 1: INSPECT Step 2: SUBMIT

## Base (w/ belief)

**10 mm short**

*untrained, states a belief*

**right after 2 steps**

Its belief turns the inspection into the plan, a 10 mm shim under

each left leg. It submits plates 1 and 4 under them.

**Misreads what it sees.**

Step 7: PUT PLATE 1 Step 8: SUBMIT

## SFT

## ball front left

## ball front left

*imitates winning games*

**wrong after 8 steps**

At step 3, plates 1 and 4 under the left legs keep the ball at

the centre. It later moves plate 1 to the front right leg and

submits plate 1 front left with plate 3 back right.

**Submits once the evidence is enough.**

Step 1: INSPECT Step 2: SUBMIT

## GRPO

**10 mm short**

*outcome reward*

**right after 2 steps**

Holding the stand up shows both left legs 10 mm shorter than the

others. It submits plates 1 and 4, the 10 mm plates, under them.

**Gives an invalid answer.**

Step 1: INSPECT Step 2: SUBMIT

## PPO

**10 mm short**

*outcome reward, critic*

**wrong after 2 steps**

Holding the stand up shows both left legs 10 mm shorter. It names

plate 1 for both legs, but each plate may be named once, so the

helpers reject the answer.

**Submits too early.**

Step 3: PUT PLATE 2 Step 4: SUBMIT

## PPO (belief + action)

## ball back left

## ball front left

*outcome + judge reward*

**wrong after 4 steps**

Plate 2 under the front left leg sends the ball to the back left

corner, and under the back left leg to the front left corner. It

never inspects the legs and submits plate 3 untried.

**Submits once the evidence is enough.**

Step 3: PUT PLATE 4 Step 4: SUBMIT

## RLVB (EM)

## ball back left

## ball still

*posterior reward, ours*

**right after 4 steps**

With plate 1 under the front left leg, the ball rolls to the back

left corner. Plate 4 under the back left leg keeps it at the

centre, and it submits both plates.

**Submits once the evidence is enough.**

Step 3: PUT PLATE 4 Step 4: SUBMIT

## RLVB

## ball back left

## ball still

*posterior reward, ours*

**right after 4 steps**

Holding the stand up shows the front left and back left legs each

10 mm short. It tries plates 1 and 4 under them, sees the ball

stay at the centre, and submits these plates.

belief

None

the reply said

the left legs are each 10 mm shorter

belief

10mm shims under front left and back left legs

the reply said

the left legs are each 10 mm shorter

belief

None

the reply said

plate 1 is under the front right leg already

belief

None

the reply said

the left legs are each 10 mm shorter

belief

None

the reply said

the left legs are each 10 mm shorter

belief

probable: both left legs need shims

the reply said

the ball is in the front left corner

belief

the required plates under each leg are determined

the reply said

the ball is still at the centre

belief

plate 1 front left and plate 4 back left level it

the reply said

the ball is still at the centre

**Figure 45** \[Standard budget\] **Where each method goes wrong on a test episode of Wobbly Stand.** Each agent

read the text version of the episode, as in figure 36. Rows, frames and colors are the same as in figure 14.

## Footnotes

1The accuracy of RLVB varies by up to 3% across training runs. For example, two training runs on Qwen3.5-4B with small changes to the settings reached 48.5 and 50.0% on HiddenGames, 32.1 and 31.9% on Pro-Worlds, and 54.0 and 56.9% on RoboQuest.

exact posterior of the correct answer. RoboQuest: the share of episodes where the feedback meets every requirement of the task, over all tasks except Puzzle Box. An episode that has ended keeps its final value at all later steps. The dash-dot line is an agent that takes random legal steps and never stops.

the accuracy of RLVB. The bars between the grey and blue bars denote the two parts of the gain, and each starts where the bar above it ends. Green bars represent gains and red bars represent losses. We pool the results across the three models and the three test seeds.

*e*

more evidence

*e*

same evidence

still leaves several answers, the share of belief lines that name a single answer. (b) On turns with sufficient evidence, the share of single-answer belief lines that name the identified answer. Each curve corresponds to one model. Each plotted point requires at least 20 belief lines. Base denotes Base (w/ belief). Table 37 reports all task groups.

sufficient. *Right*: share of correct answers among the answers given with sufficient evidence. *Exact line*: share of belief lines that name all answers still possible and no others, given once over all turns as in table 2 and once at the states that both agents reach. *Single right*: share of single-answer belief lines that name the true answer. For *Single* *right*, we count only states with sufficient evidence at which both agents write a single-answer line, so both agents are judged on the same evidence. A state is a test game together with the evidence in it. This evidence is given by the objects already tested on the Tabletop tasks and by the number of answers still possible on the other tasks, as in table 6. Every state is weighted equally. – denotes fewer than 20 answers or states. Base denotes Base (w/ belief).

teacher 5.9 6.0

teacher 33

step 1 steps 2-4

step 1 steps 2-4 steps 5-7 steps 8+ Steps since the start of the game

*no random policy and no teacher exist*

step 1 steps 2-4 steps 5-7 steps 8+

up to four windows. A window is shown only if at least 30 test games have a step in it, as in table 46. The value is the rise in the correct answer’s exact posterior (%), or on RoboQuest the rise in the share of requirements met. We average this value over the steps taken in a window before the evidence is sufficient. The dotted line shows a random step, and the dashed line shows the posterior teacher’s average step. RoboQuest has neither line. The bands show 95% intervals.

on the last turn. *Answers with a single-answer line*: share of these episodes in which this line names a single answer. *Single answer correct*: among the episodes of RLVB whose last belief line names a single answer, the share in which this answer is the true answer. *All* counts all such episodes, and *Sufficient evidence* counts only those with sufficient evidence at the answer. On RoboQuest, language-model readers judge every line against the trace of an episode that solved the same instance. Base denotes Base (w/ belief). Results are pooled across the three models and the three test seeds.

when open when open

the evidence is sufficient. *On time*: it commits on the first turn with sufficient evidence. *+1* and *+2 or more*: it commits one turn later, or two or more turns later. *No answer*: the episode ends without an answer. *Steps*: the average number of steps per episode. The posterior teacher commits on time in every episode and takes 2.5 steps on average. Base denotes Base (w/ belief), and PPO denotes PPO (belief + action). Results are pooled across the three test seeds.
