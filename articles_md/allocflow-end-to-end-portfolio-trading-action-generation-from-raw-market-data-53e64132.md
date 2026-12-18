---
title: "AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data"
source: "Hugging Face Daily & Monthly Papers"
source_id: "huggingface-papers"
category: "paper"
url: "https://arxiv.org/pdf/2611.19937"
author: ""
published: "2026"
fetched_at: "2026-12-17T10:28:04+00:00"
tags: []
---

# AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

_Original: https://arxiv.org/pdf/2611.19937_

*November 2026*

**Annan Wang**1,∗**, Yuchen Xie**1,∗**, Yu Cen**2**, Leon Liangyu Chen**3**, Qianyu Julie Zhu**4**, Xin Li**1**, Tianyi Wei**1**and Weisi Lin**1

1Nanyang Technological University, 2Independent Researcher, 3Stanford University, 4Massachusetts Institute of Technology ∗Equal contribution

Project page: https://allocflow.github.io

Contact: annan001@e.ntu.edu.sg

**Real-world portfolio management requires converting noisy market observations into coordinated, simulta-** **neous allocations across multiple assets under shared capital constraints. Advances in forecasting models** **and alpha discovery help identify opportunities. However, traditional pipelines often decouple signal** **forecasting from portfolio construction, potentially misaligning learning with allocation and execution** **objectives. We present AllocFlow, an end-to-end flow-matching framework that directly generates joint** **portfolio allocations from raw multi-asset market histories. To capture dependencies among portfolio** **positions, AllocFlow employs a cross-asset flow Transformer conditioned on temporal market representa-** **tions to generate continuous, signed position weights across all instruments jointly. To address the sample** **inefficiency and instability of learning continuous allocation policies from scratch, we establish a two-stage** **training scheme: strategy-supervised imitation shapes a structured distribution of candidate portfolios,** **followed by group-relative reinforcement learning (RL) that refines joint decisions using portfolio-level** **financial rewards and a frozen policy reference. On hourly cryptocurrency perpetual futures, RL refinement** **raises the annualized net return of the imitation policy from 27.79% to 51.38% and its Calmar ratio from** **0.955 to 4.043, surpassing the teacher strategy on every metric, and AllocFlow reaches a Calmar ratio of 4.90** **on six further months of unseen 2026 data without retraining.**

quarterly profits reinvested fixed notional, no reinvestment

800

3.0

## IN-SAMPLE

## OUT-OF-SAMPLE

2.5

2.0

1.5

1.0

−1

0.5

−2

0.0

**Figure 1 | After-cost trading performance** from 01 Jan 2020 to 31 Dec 2025. The dashed line marks the out-of-sample start. Purple shows cumulative PnL on fixed notional, orange shows a view with profits reinvested quarterly, and color indicates rolling 365-day annualized Sharpe.

## 1. Introduction

Algorithmic trading has evolved from explicit rules and statistical portfolio construction toward learned signals, policies, and market representations. Classical portfolio construction formalizes the balance between expected return and risk \[33\], while modern machine learning extracts richer predictive signals \[15\]. Recent financial

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

foundation models learn reusable representations of price histories \[46\], and language-model agents and reinforcement learning (RL) increasingly automate alpha discovery \[6, 25, 51, 55\]. Yet an improved forecast or alpha does not by itself determine a better trade. Its economic value depends on how it is converted into positions, combined with other opportunities, and implemented through rebalancing. Optimizing these intermediate signals separately can therefore leave a gap between what a model learns and what a trading account needs to achieve \[12\].

An account must choose *how much to allocate to each instrument, in which direction*, under shared capital and exposure considerations. A correct directional forecast can still lead to a poor decision if the position is oversized, duplicates another exposure, or costs too much to change. Conversely, coordinated long and short positions can exploit relative opportunities without relying on a large directional market bet. Each position must therefore be considered in relation to the others. Direct trading and portfolio policies have a substantial history \[19, 23, 36\]. We investigate how to realize this joint decision through an end-to-end generative model and a training procedure that produces profitable portfolio behavior.

Our goal is to make joint trading decisions for the entire portfolio directly from raw market observations. To realize this challenging goal, the action representation must express coordinated positions, while training must discover profitable allocations within a large continuous space. Historical observations provide noisy outcomes and no unique optimal portfolio label. Temporal pretraining supplies useful market representations \[20, 46, 61\], but does not itself determine a trading policy. RL can optimize financial outcomes directly \[10, 36, 58\]; however, uninformed exploration must discover meaningful position relationships and sizing while learning from noisy returns. Trading costs can further favor inactivity when candidate portfolios have insufficient expected benefit. Financial RL frameworks have tried to address parts of these challenges \[18, 30\], and generative policies offer expressive continuous-action models \[8\]. The remaining design question is how to combine an appropriate joint action model with an informative starting point and effective portfolio-level optimization.

We propose AllocFlow, a cross-asset flow Transformer that generates continuous, signed position weights conditioned on pretrained temporal market representations. Together with the model, we designed a two-stage training recipe that separates acquiring trading structure from improving portfolio outcomes. We train the randomly initialized action head through imitation learning (IL) of an alpha-based strategy, teaching relative position preferences, direction, and scale to yield a structured distribution of candidate portfolios. This gives RL a coherent starting region for search without making the teacher’s standalone performance the final objective. Group-relative RL then compares candidate portfolios under shared market outcomes and improves their financial rewards, while a frozen policy reference guides the updates. The encoder supplies market information; the action module learns how to convert that information into coordinated allocations and refine them through reward feedback. Here, *end-to-end* means that AllocFlow maps raw market histories to executable target weights with no intermediate forecast, alpha score, or optimizer; the pretrained encoder stays frozen, as in end-to-end vision-language and robot policies \[28, 37, 47\], and allocations are learned directly under a portfolio objective \[59\]. We focus on cryptocurrency perpetual futures, which trade around the clock, allow long and short positions at the same fee, and offer a liquid, weekly rotating universe.

On hourly cryptocurrency perpetual futures, RL refinement raises the annualized net return from 27.79% after imitation to 51.38%, the Sharpe ratio from 0.954 to 2.192, and the Calmar ratio (annualized net return over maximum drawdown) from 0.955 to 4.043 over 14 months, so that AllocFlow surpasses its own teacher on every metric; it also reaches a Calmar of 4.90 on six further months of 2026 data without retraining. Each part of the design is necessary: under the identical RL objective, a parameter-matched Gaussian policy reaches a Calmar of at most 1.92, direct differentiable optimization of the same reward at most 1.74, and RL from a randomly initialized head loses 75% per year.

Our contributions are threefold: (i) **Joint action generation from market histories.** A frozen financial encoder compresses each asset’s history, and a cross-asset flow Transformer produces the signed target book (the vector of signed position weights) in one decision; (ii) **Strategy-guided refinement.** Imitation supplies coherent portfolio proposals, then group-relative RL with a frozen reference improves their portfolio-level reward; (iii) **Strong performance beyond the teacher.** RL raises the Calmar of the imitation policy from 0.955 to 4.043, more than twice that of the teacher (1.733), and replacing the action head, encoder, teacher, or reward, or removing imitation, each yields a lower Calmar.

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

## 2. Related Works

**From market information to decisions.** Forecasting and financial foundation models learn market representations \[15, 31, 46, 48\], while AlphaGen, AlphaSAGE, AlphaAgent, and R&D-Agent-Quant mine predictive signals \[6, 25, 51, 55\]. Their outputs can inform a portfolio, but require a further rule to choose signed positions. AllocFlow instead learns the complete joint allocation and evaluates its realized outcome.

**Direct portfolio learning.** Trading and portfolio RL already map observations to actions \[19, 23, 36, 59\], and imitation-assisted portfolio learning is established \[11\]. Recent RL portfolio methods adapt to risk and market regimes \[7, 22, 39\], and crypto trading agents are guided by hindsight-optimal oracles \[41, 42, 62\]. Recent approaches combine learned information with mean-variance allocation, executable programs, Black-Litterman scenarios, differentiable sparse optimization, or ranked allocation \[17, 49, 50, 56, 60\]. Our contribution is a flow-generated continuous joint action and a strategy-guided refinement procedure. The operative difference is what the policy emits: an alpha score, an optimizer input, a trading program, and a vector of executable target weights define different decision boundaries. Our experiments therefore compare complete deployed portfolios while using within-model controls to examine the action generator itself.

**Generative action refinement.** Flow matching transports noise to continuous samples \[27\]; diffusion and flow policies apply generative models to actions \[3, 8\]. DPPO, Flow-GRPO, and ReinFlow demonstrate reinforcement updates for such policies \[29, 43, 57\]. These methods are widely adopted in continuous-space dense generation tasks, e.g., image generation and robotic action generation. We adapt this connection to portfolio trading actions, using imitation for initialization and a frozen reference during reward refinement. Appendix D discusses execution-aware trading and other generative finance work.

## 3. Method

A market representation can provide a compact market context without deciding how it should be traded alongside other assets. AllocFlow aims to generate a complete target portfolio from raw market histories. As Figure 2 shows, a frozen encoder first condenses those histories, imitation gives the joint action generator a useful starting distribution, and reward-guided refinement improves the resulting portfolio decisions.

Market Tokens

Market Data

Encoder

Diffusion Transformer

Instrument to ID

Raw Market Data (Price & Volume)

mapping

Allocation State Tokens

(a) *AllocFlow* model pipeline Denoising

(b) Stage 1 - Imitation Learning

AllocFlow

Teacher Alpha

(c) Stage 2 - Reinforcement Learning

AllocFlow

Hold for 24 Hours

Financial

Flow-GRPO Reward

**Figure 2 | AllocFlow from market histories to portfolio decisions.** (a) Frozen Kronos yields a coarse/fine market-token pair per asset; the instrument-ID mapping connects each pair to its allocation-state token. The DiT-style flow head generates a joint target book. (b) Causal strategy allocations initialize the head through imitation. (c) A 24-hour portfolio reward and a frozen IL reference guide Flow-GRPO refinement.

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

### 3.1. Generating a portfolio from compact market context

Portfolio weights should be decided together: a position’s value depends on the other exposures and the neutrality of the complete book. Market data arrive as hourly *bars*, each aggregating the open, high, low, and close prices and the traded volume (OHLCV) over one hour; Appendix E defines all financial terms. At market time *t*, let U*t* contain *Nt* eligible assets and let *Xt* ∈R*Nt*×*L*×*C*contain their available histories. The policy produces signed target weights *wt* ∈R*Nt*relative to a fixed account notional. Positive and negative weights denote long and short positions. Execution rounds the target to b*wt* and applies it after one bar. In the fixed-notional ledger, the trading action is simply ∆*wt*+1 = b*wt* −b*wt*−1, with zero weight assigned to names outside each target’s asset list. Thus the model learns the desired book, while the ledger obtains orders and fees from changes to that book (Appendix C.1).

Direct attention over every bar of every asset would make the action head’s context long. We therefore freeze Kronos \[46\], a financial foundation model pretrained to predict the next bar from tokenized OHLCV sequences, and use its temporal representation rather than its next-bar forecast. For each asset, normalized OHLCV and derived amount become coarse and fine token IDs. A single forward pass provides two hidden states before their logit heads: the final normalized coarse-decoder context and the fine dependency-layer output conditioned on that context and a coarse-token query. We mean-pool the last eight steps of each stream, obtaining one coarse and one fine market token per asset. This path neither samples a next-bar token nor feeds a predicted price to the policy (Appendix B.1). Kronos is designed for forecasting rather than trading: its own forecasts lose money after fees, zero-shot and after LoRA adaptation (Table 3), so AllocFlow takes only its representation and learns every trading decision in the flow head.

We interleave the *Nt* token pairs and append their mean as a shared market token, yielding 2*Nt* + 1 tokens for the DiT-style flow head \[40\]. The instrument-to-ID mapping associates each pair with the allocation-state token whose output is that asset’s target weight (Figure 2a). The head can therefore compare opportunities across assets while generating their positions together. At inference, both token sets are assembled for the current U*t*: membership, size, and order may change for instruments with mapped IDs, without fixed asset-specific output slots. “End-to-end” refers to this bars-to-weights inference path; Kronos remains frozen. The frozen-encoder comparison in Table 5 examines the representation choice.

The allocation-state tokens form a continuous action vector, so a flow model can generate alternative complete books instead of assigning positions independently. Starting from *z*0 ∼N(0, *I*), the market-conditioned velocity field evolves the vector according to d*z*τ/dτ = *v*θ(*z*τ, τ; *Xt*). Flow time τ ∈\[0, 1\] indexes generation and is distinct from market time *t*. Each update changes the whole vector; four Euler steps are used at inference. The final state is decoded as

*Pt* = *I* −**11**⊤ *cPtz*1,

*wt* = 1

*c* = 10. , (1) *Nt*

Projection removes the common component, imposing 1⊤*wt* = 0 before execution rounding, while the model still chooses relative directions, sizes, and variable gross exposure ∥*wt*∥1. There is no additional hard gross cap in the evaluated decoder; dollar neutrality alone does not imply beta neutrality or bounded risk (Appendix A.2). Current holdings enter the trading ledger, not the policy input; Section 5.5 shows that adding them to the input extends AllocFlow directly to closed-loop control. The action-head and depth ablations in Tables 2 and 6 test this joint generator.

**Why flow matching.** Flow matching suits portfolio allocation for three reasons. First, the action is a joint distribution over complete books of signed weights, for example, when several correlated assets are candidates for the same short. Second, group-relative RL needs coherent alternatives: the flow samples complete books from the learned distribution, whereas a diagonal Gaussian perturbs one mean book coordinate by coordinate. Third, the stochastic flow sampler provides the closed-form transition likelihoods that Flow-GRPO optimizes. A parameter-matched Gaussian policy trained with the identical objective reaches less than half of the flow policy’s Calmar (Section 5.1).

### 3.2. Imitation learning

A continuous generator trained only from financial rewards would have to discover coordinated books through noisy outcomes and trading costs. We therefore initialize the action head randomly and train it by imitation learning on causal strategy decisions *w*⋆ *t*; only the frozen Kronos encoder starts from pretrained weights. We design our teacher method, named AgenticAlpha, by aggregating effective alphas mined by AlphaGen \[55\] and AlphaSAGE \[6\] to supply the reference demonstrations (the two alpha sets each manage half of the capital;

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

Appendix B.1 gives the construction and its leading alphas), while also employing other common teachers to test whether refinement depends on this particular teacher as discussed in Section 5.2 and Table 4. These are historical strategy actions, not hindsight-optimal portfolios: imitation supplies plausible directions and scale for exploration, without making the teacher’s return the final objective.

Conditional flow matching moves noise toward each demonstrated book. With *at* = *cw*⋆ *t*, ϵ ∼N(0, *I*), and sampled flow time τ, define *z*τ = (1 −τ)ϵ + τ*at* and minimize

 1 LFM = E

![Equation 1](assets/allocflow-end-to-end-portfolio-trading-action-generation-from-raw-market-data-53e64132/eq-01.png)

*v*(*z*,; *Xt*)(*at*)2 *Nt*

.

This teaches a distribution over complete allocations. Because useful search proposals also require reliable relative preferences and nontrivial sizing, we supplement flow matching with a direct-score readout and losses on the estimated terminal action b*a* = *z*τ + (1 −τ)*v*θ(*z*τ, τ; *Xt*). The imitation objective is

LIL = LFM + Lscore + 0.5Lweight + 0.05Lrank + 0.1Lgross. (3)

The ranking term preserves which assets the teacher favors; the weight and gross terms preserve direction, relative size, and book scale. Appendix A.1 discusses the uninformative no-trade case. Imitation shapes where RL begins without requiring it to reproduce a teacher action. The teacher ablation in Table 4 examines this initialization choice.

### 3.3. Refining joint decisions with portfolio rewards

Imitation makes the generated books meaningful, but it cannot tell the policy which deviations improve portfolio outcomes. Flow-GRPO \[29\] therefore compares complete candidate books under the same future market path. For each historical context, the old policy samples *G* = 8 candidates through *K* = 10 stochastic flow transitions. Each is held fixed over the same *H* = 24 forward hourly bars. To compare composition rather than reward a mere increase in leverage, we normalize each decoded candidate to gross exposure *g*0 = 0.85 before scoring:

*wi* *pi*,*h* = e*w*⊤ *irt*,*h*, *Ri* = e*wi* = *g*0 ∥*wi*∥1 + ε,

![Equation 2](assets/allocflow-end-to-end-portfolio-trading-action-generation-from-raw-market-data-53e64132/eq-02.png)

8760 mean*H* *h*=1*pi*,*h* . std*H* *h*=1*pi*,*h*+ ε

Here *rt*,*h* is the vector of returns *h* bars ahead. Scoring all candidates of a state on the same path at the same gross exposure makes the reward a controlled comparison of book composition. Stage 2 is thus a contextual bandit over target books: as in standard portfolio RL for liquid markets \[19\], the policy is a price taker whose trades do not move prices, so holdings affect outcomes only through the trading costs that the ledger charges on every change of the target book, and the reward measures the quality of a complete book without the credit-assignment noise of long, path-dependent rollouts. All reported results use the deployed after-fee ledger, where the policy sets its own exposure every hour (Section 5.5 compares deployment-aligned rewards).

Financial rewards are noisy, so unrestricted updates could discard the structure learned from demonstrations. We keep a copy of the imitation-learned policy θIL frozen as a soft reference while updating only the action head. Following clipped policy optimization \[44, 45\] and stochastic flow-policy refinement \[29, 57\], let *Ai* = clip((*Ri* −*R*)/(*sR* + ε), −5, 5) be the group-relative advantage. For mean per-asset transition log density ℓ*i*,*k* θ, set *qi*,*k* = exp(ℓ*i*,*k* θ−ℓ*i*,*k* old). The update minimizes

![Equation 3](assets/allocflow-end-to-end-portfolio-trading-action-generation-from-raw-market-data-53e64132/eq-03.png)

RL = (*qi*,*k*, *Ai*) +(*qi*,*k*, *Bi*,*k*) +*i*,*k* .

Here C is the negative clipped surrogate. The detached *Bi*,*k* favors transitions scored more highly by this frozen reference than by the old policy, following the on-policy distillation idea of Wang et al. \[52\]; K*i*,*k* penalizes deviation of transition means from that reference. We use λ = 0.1, β = 0.004, and ratio clipping δ = 10−3; Appendix B.3 specifies the sampler and dimension normalization. The reference guides exploration without forcing exact imitation. After training, the same head generates target books with four deterministic Euler steps. The reward ablation in Table 7 examines the choice of financial objective.

## 4. Experiments

The main experiment asks whether generating a joint target book improves realized, after-fee portfolio outcomes. We first compare imitation with its RL-refined continuation under the same model and ledger, then place the complete policy alongside published alpha-mining methods. Section 5 examines which design choices account for the observed differences.

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

### 4.1. Model Training

We train the randomly initialized action head in two stages while keeping the pretrained Kronos encoder frozen. First, AgenticAlpha produces a target portfolio for each historical market context using only information available at that time. The head learns from these examples through flow matching; auxiliary losses help it preserve the teacher’s position sizes, asset preferences, and total exposure. This imitation learning (IL) stage gives the policy plausible complete portfolios before it is asked to improve financial outcomes.

In the second stage, the policy generates eight alternative portfolios for each training context. We scale each to 0.85 gross exposure, hold it fixed over the same next 24 hourly bars, and compute its gross Sharpe. This controls for leverage and market path when comparing candidate allocations. Flow-GRPO compares the eight scores and updates the head toward better candidates, while a frozen copy of the imitation-learned policy keeps updates anchored. Demonstrations and reward windows exclude the test period. This fixed-book reward guides training; the backtest below evaluates changing target books after fees. At test time, four Euler steps generate each target portfolio. Appendix B.3 gives the sampler details.

### 4.2. Evaluation design

We use cryptocurrency perpetual futures (futures contracts without expiry that can be held long or short) because granular historical trading records are freely and publicly available over long periods. Policy training and test samples are strictly separated in time. Kronos pretraining ends in June 2024 \[46\], before the hourly test from November 2, 2024, to December 31, 2025; thus the frozen encoder has no test-period information in its weights. Every week, the eligible list is recomputed as the 20 assets with the highest cumulative trading volume in the preceding 60 days. This causal reconstitution tests a changing opportunity set rather than a list selected with knowledge of the full test period.

All targets enter a fixed-notional ledger after one bar. Orders are changes from current to target weights, including entries and exits when the eligible list changes, and incur 5 basis points (bps, 0.01%) per unit of absolute traded weight. This fee is the maximum of the base-tier taker fees of major perpetual-futures venues and the fees in prior crypto trading papers, and the median half-spread of the traded contracts is only 0.24 bps (Appendix C.3). We report arithmetic annualized net return, additive maximum drawdown (MDD), net daily Sharpe, Calmar, and average daily turnover (TO), as defined in Appendix C.1. These measures jointly test profitability, downside exposure, and the trading needed to obtain it.

Published alpha-mining baselines use a common multi-asset signal-to-allocation pipeline, whereas AllocFlow generates weights directly. The IL-to-RL comparison keeps the frozen encoder and action-head architecture the same, making it the more direct test of reward refinement. Teacher strategies and native long-only Kronos deployment are examined separately in Section 5.

### 4.3. Quantitative Results

Reward refinement improves the book on both sides of the return-risk trade-off. In Table 1, net annualized return rises from 27.79% after IL to 51.38% after RL, while MDD falls from 29.10% to 12.81%. The resulting Calmar increase is thus supported by both a larger numerator and a smaller drawdown, rather than by return alone. Because both stages use the same frozen representation and action-head architecture, this comparison is the main evidence that the reward stage changes the quality of the generated portfolio. The AllocFlow (RL) results in Table 1 are means with standard deviations over AllocFlow trained with five random seeds; each metric is computed for each seed before averaging.

**Table 1 | Main results.** Return and MDD are percentages; TO is average daily turnover. Published alpha-mining baselines share a multi-asset signal-to-allocation pipeline, while AllocFlow generates positions directly.

Return ↑ MDD ↓ Sharpe ↑ Calmar ↑ Policy TO

AlphaGen \[55\] 35.42 20.60 1.242 1.720 0.248 AlphaSAGE \[6\] 31.30 23.36 1.396 1.340 1.255 R&D-Agent-Quant \[25\] 20.69 18.53 0.967 1.117 0.397 AlphaAgent \[51\] 29.12 26.93 1.048 1.081 0.651

AllocFlow (IL) 27.79 29.10 0.954 0.955 1.143 **51.38** ±2.04 **12.81** ±1.51 **2.192** ±0.086 **4.043** ±0.379 1.976 ±0.047 AllocFlow (RL)

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

The improvement also survives a more demanding trading profile: average daily turnover increases from 1.143 to 1.976, and the reported return already deducts the associated fees. Net daily Sharpe also rises, so the policy improves under a volatility-adjusted measure as well as the drawdown-based Calmar ratio. Figure 1 adds a temporal view of one run: over a test window longer than a year, after-cost PnL trends upward and the plotted rolling 365-day Sharpe stays near 2 for much of the out-of-sample period, supporting sustained profitability. Figure 3 zooms into two concrete trading decisions changed by RL, and Section 5 examines behavior and objective choice more directly.

Against external methods, the final policy achieves the highest reported net return and Calmar in Table 1; the strongest listed alpha baseline reaches 1.720 Calmar. This comparison evaluates complete signal-to-position pipelines, which is relevant because AllocFlow is designed to decide positions jointly instead of converting independent alpha scores afterward. The fixed-backbone head comparisons in Section 5 isolate the contribution of the action head.

**Longer out-of-sample test.** Without retraining, the same policy reaches a Sharpe of 2.06 and a Calmar of 4.90 on six further months from January to June 2026 (Table 12 in Appendix C.2), extending the out-of-sample period to 20 months, more than twice the test windows of recent RL methods for crypto trading \[24, 63\].

## 5. Ablations

The ablations study the AllocFlow design from three sides: market features must carry useful context, the action head must turn them into a coherent book, and reward refinement must improve on imitation. We compare heads, teachers, encoders, depth, and rewards on the after-fee ledger of Table 1; the native Kronos forecast deployment is identified separately.

### 5.1. The profitability comes from the Joint Action Generation or Kronos

If frozen Kronos features alone explained the portfolio gain, simpler heads on those features should benefit similarly from reward refinement. We compare the flow head with an MLP, a one-pass Transformer, and a sequential autoregressive categorical head under the reported IL and RL configurations (Table 2). The first three reach similar Calmar after imitation, but the flow head improves from 0.955 to 4.043 after RL, while the MLP and one-pass Transformer reach only 1.307 and 0.960; the distinction emerges during refinement, which supports a distribution of complete continuous books as a match for portfolio-level search.

The categorical head supplies a further contrast: its imitation-learned book loses money, and its tested RL continuation produces no trades, consistent with poor proposals making group-relative improvement difficult. All heads share the same GRPO code and differ only in the policy kernel; the one-pass Transformer is a parameter-matched stochastic policy sampling books from N(µ, σ2*I*) (Appendix B.5). Across exploration scales σ (Table 2b), it reaches a Calmar of at most 1.92, versus 4.043 for the flow policy, and stays below 1 in the other four settings. From imitation policies of similar quality (Calmar 0.878 and 0.955), RL thus adds 3.1 to the flow policy’s Calmar, three times its gain for the Gaussian policy.

**Table 2 | Action-head comparison with frozen Kronos.** (a) “NT” denotes an observed no-trade outcome, for which riskadjusted ratios are not meaningful. (b) Exploration-scale sweep of the Gaussian one-pass Transformer under the identical GRPO objective; the σ = 0.2 run is the one in (a).

After IL After RL

Head Return (%) Sharpe Calmar Return (%) Sharpe Calmar

Flow Transformer 27.79 0.954 0.955 51.38 2.192 4.043 MLP 27.31 0.935 0.912 20.12 0.856 1.307 One-pass Transformer 27.78 0.949 0.878 20.85 0.786 0.960 −35.51 −1.189 −0.480 Autoregressive NT

(b) Calmar after RL, Gaussian one-pass Transformer versus flow head

σ = 0.05 σ = 0.1 σ = 0.2 σ = 0.4 σ = 0.8 Flow head

−0.55 −0.62 −0.12 **4.043** ±0.379 Calmar 0.96 1.92

Could Kronos’s next-bar forecasts be traded directly, without learning a joint allocation policy? Deployed through their native long-only top-*K* ranking rule, both zero-shot and LoRA-adapted forecasts lose money after

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

fees (Table 3), illustrating the gap between extracting market information and converting it into a profitable book.

### 5.2. Demonstrations initialize action space; RL creates value

Teacher variation probes the role of imitation: does it merely copy a profitable expert, or does it provide structured candidate books that RL can improve? For each of four causal strategies, AgenticAlpha (AlphaGen and AlphaSAGE signals developed on training data), MACD (12h, 26h), MACD (48h, 104h), and Alpha101 #9 \[21\], we train a new randomly initialized action head by imitation and continue it with RL on the same ledger (Table 4). Calmar improves in every pair, including short-horizon MACD, whose IL policy is loss-making, so the RL improvement does not require a profitable teacher.

Initialization still matters: AgenticAlpha yields the strongest refined policy among these teachers, and AllocFlow surpasses this teacher on every metric (Calmar 4.043 versus 1.733; Appendix B.1). The combined pattern fits our two-stage design that demonstrations supply nontrivial directions and sizes, while reward feedback selects better portfolios from that starting region.

**Imitation is necessary.** Flow-GRPO from a randomly initialized head, with the same encoder, sampler, reward, and RL steps (the reference terms switched off, as there is no imitation policy), produces no meaningful trading: it stays at the level of an untrained head and loses 75% per year, and with 4.8 times more RL steps, roughly the total compute of IL and RL, its gross exposure drifts to 4.5 times the capital and its drawdown exceeds the capital. Random candidate books make reward differences mostly noise, so the group-relative advantage carries little information; imitation supplies coherent books in which this comparison becomes informative. None of 11 pure-RL trading methods trained from scratch on our data reaches the Sharpe of BTC buy-and-hold, and AllocFlow achieves four times the Sharpe of the best of them with one quarter of its drawdown (Appendix C.4); leading crypto RL methods likewise guide their agents with hindsight-optimal oracles \[41, 42, 62\].

**Table 3 |** Kronos forecasts with native long-only deployment; these portfolios use a different allocation rule.

Kronos-direct Return (%) Sharpe Calmar

−44.502 −0.469 −0.438 Zero-shot −34.570 −0.391 −0.312 LoRA

## price peaks

−5

**−22.1% in 24h**

−10

−15

−20

−25

−30

## baselines stay LONG

## AllocFlow-RL turns SHORT

## and add all the way down

**-2.31%**

**-1.78%**

AllocFlow-IL

**+0.76%**

AllocFlow-RL

04-05 09h 04-05 21h 04-06 09h 04-06 21h 04-07 09h

−1.5 0.0 1.5 position held:   blue = short    red = long

**Table 4 |** Policy Calmar by teacher signal.

Teacher After IL After RL

AgenticAlpha 0.955 4.043 −0.559 MACD (12h, 26h) 1.856 MACD (48h, 104h) 0.538 2.114 Alpha101 #9 0.401 1.068

**+30.0% in 24h**

## price bottoms

## baselines stay SHORT

## AllocFlow-RL turns LONG

## and miss the entire rally

**-0.21%**

**-0.07%**

**+1.29%**

12-19 17h 12-20 05h 12-20 17h 12-21 05h 12-21 17h

**Figure 3 | Opposite asset-level reversals.** Left: AUCTION falls from a local peak. Right: 1000PEPE rebounds from a local positions are short/long. The labels beside each panel give asset-specific PnL over the subsequent 24 hours.

bottom. Black dashed lines mark price turns; blue dotted lines mark RL’s earlier change in position direction. Blue/red

**Zoom-in to local decision traces.** Aggregate ratios cannot reveal what changed in an individual trade, so Figure 3 aligns asset prices with the teacher, IL, and RL position ribbons around two opposite turning points:

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

does RL change direction in time for the subsequent move, rather than merely rescale the demonstrated book? On AUCTION, RL turns short about 11 hours before the peak while the teacher and IL stay long through much of the decline; as the asset falls 22.1% over the next 24 hours, RL records +0.76% asset-specific PnL versus −1.78% for IL. On 1000PEPE, RL covers its short and turns long about 11 hours before the bottom while the teacher and IL remain short; as the asset rises 30.0% over the next 24 hours, RL records +1.29% versus −0.07% for IL. Refinement can thus alter the sign and timing of decisions in either direction; these windows explain a mechanism, not its frequency across the portfolio.

### 5.3. Market representation

The flow head can learn a useful book only if its market tokens preserve trading-relevant information. Replacing frozen Kronos with a frozen iTransformer while keeping the flow head loses heavily after both IL and RL on the same ledger (Table 5), and reward refinement does not recover the Kronos-conditioned performance. With the losing Kronos-direct deployment, this shows that good market features become valuable only when a suitable head learns to allocate from them.

**Table 5 |** Encoder replacement with a flow head. Return is annualized arithmetic net percent.

Encoder / stage Return Sharpe Calmar

Kronos / IL 27.79 0.954 0.955 Kronos / RL 51.38 2.192 4.043 iTransformer / IL −141.58 −5.359 −0.850 iTransformer / RL −119.29 −7.119 −0.846

### 5.4. The Effect of Flow-head Size

**Table 6 |** Flow-head depth with frozen Kronos. After-fee return is in percent.

Depth / stage Return Sharpe Calmar

12L / IL 29.37 0.999 1.033 12L / RL 46.74 2.109 3.728 32L / IL 27.79 0.954 0.955 32L / RL 51.38 2.192 4.043

With the same frozen Kronos representation and two-stage training (Table 6), a 12-layer head is slightly stronger than the 32-layer head after IL, both improve markedly under RL (3.728 Calmar for 12 layers), and the deeper head achieves the higher final return and Calmar.

### 5.5. Reward choice and RL objective

The group-relative update can only prefer the behavior its reward distinguishes, so Table 7 compares Sharpe, cumulative return, mean return, and a risk-adjusted-return reward against the IL starting policy on the same ledger. Cumulative return gives the highest annualized return, but the Sharpe-trained policy has the smallest MDD and highest Calmar while trading more than the return-focused variants, so its downside improvement is not simply the result of trading less; the risk-adjusted-return variant loses money, so nominal risk adjustment does not by itself ensure a useful training signal.

**Deployment-aligned objectives.** Putting gross exposure or fees into the reward lowers the deployed performance (Appendix B.4): scaling the Sharpe by gross exposure raises the MDD to 18.1% and lowers the Calmar from 4.043 to 2.76, and charging fees lowers turnover to 1.30 but raises the MDD to 26.0% (Calmar 1.98). With holdings as an additional input, the closed-loop policy reaches a Calmar of 4.59 with a turnover of 1.38, and a no-trade band at execution raises the Sharpe to 2.46 and the Calmar to 5.75.

**Table 7 |** Reward ablation. Return and MDD are percentages.

Training reward Return MDD Sharpe Calmar TO

IL initialization 27.79 29.10 0.954 0.955 1.143 Sharpe 51.38 12.81 2.192 4.043 1.976 Cumulative return 60.62 16.79 2.150 3.611 1.658 Mean return 58.36 17.19 2.051 3.395 1.613 −10.63 −0.480 −0.372 Risk-adjusted return 28.60 2.070

**Policy gradients versus direct optimization.** Back-propagating the same differentiable reward through the deterministic 4-step ODE from the same IL checkpoint (DRaFT; Clark et al. 9) reaches a Calmar of at most 1.74 across four settings, versus 4.043 for Flow-GRPO (Appendix C.5). Policy gradients need only reward values, so they also apply to grid-rounded rewards such as the deployed P&L; group-relative scoring standardizes and

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

clips rewards within a group, whereas each pathwise gradient follows one realized price path and mainly raises turnover; and the stochastic sampler also provides the closed-form likelihoods that Flow-GRPO optimizes.

## 6. Conclusion

AllocFlow turns raw multi-asset histories into complete signed portfolios through a cross-asset flow model: strategy-supervised imitation establishes structured, nontrivial trading actions, and group-relative RL with a frozen reference then improves their portfolio performance. Improvements across four demonstration priors support this progression, and architecture comparisons show that market representations must be paired with an action model that both expresses coordinated allocations and supports reward-based updates. Together, they realize a profitable instance of direct joint portfolio decision-making that surpasses its teacher on every metric, holds on six further months of unseen data, and extends directly to closed-loop control.

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

## References

\[1\] Ahmad Aghapour, Erhan Bayraktar, and Fengyi Yuan. Solving dynamic portfolio selection problems via score-based diffusion models, 2025. URL https://arxiv.org/abs/2507.09916.

\[2\] Boris Belyakov. AlphaZeroBeta: Deep reinforcement learning for market-neutral portfolios, 2026. URL

https://arxiv.org/abs/2607.18001.

\[3\] Kevin Black, Noah Brown, Danny Driess, Adnan Esmail, Michael Equi, Chelsea Finn, Niccolo Fusai, Lachy Groom, Karol Hausman, Brian Ichter, Szymon Jakubczak, Tim Jones, Liyiming Ke, Sergey Levine, Adrian Li-Bell, Mohith Mothukuri, Suraj Nair, Karl Pertsch, Lucy Xiaoyang Shi, James Tanner, Quan Vuong, Anna Walling, Haohuan Wang, and Ury Zhilinsky. π0: A vision-language-action flow model for general robot control, 2024. URL https://arxiv.org/abs/2410.24164.

\[4\] Gabriel Borrageiro, Nick Firoozye, and Paolo Barucca. The recurrent reinforcement learning crypto agent. *IEEE Access*, 10, 2022.

\[5\] Hans Bühler, Lukas Gonon, Josef Teichmann, and Ben Wood. Deep hedging, 2018. URL https://arxiv. org/abs/1802.03042.

\[6\] Binqi Chen, Hongjun Ding, Ning Shen, Taian Guo, Jinsheng Huang, Luchen Liu, and Ming Zhang. AlphaSAGE: Structure-aware alpha mining via GFlowNets for robust exploration. In *International Conference* *on Learning Representations*, 2026. URL https://proceedings.iclr.cc/paper\_files/paper/2026/hash/ 06115011841a8d500050261c0ac4b1e4-Abstract-Conference.html.

\[7\] Jiayi Chen, Jing Li, and Guiling Wang. MARS: A meta-adaptive reinforcement learning framework for risk-aware multi-agent portfolio management. In *Proceedings of the AAAI Conference on Artificial Intelligence*, 2026.

\[8\] Cheng Chi, Zhenjia Xu, Siyuan Feng, Eric Cousineau, Yilun Du, Benjamin Burchfiel, Russ Tedrake, and Shuran Song. Diffusion policy: Visuomotor policy learning via action diffusion, 2023. URL https://arxiv. org/abs/2303.04137.

\[9\] Kevin Clark, Paul Vicol, Kevin Swersky, and David J. Fleet. Directly fine-tuning diffusion models on differentiable rewards. In *International Conference on Learning Representations*, 2024.

\[10\] Yue Deng, Feng Bao, Youyong Kong, Zhiquan Ren, and Qionghai Dai. Deep direct reinforcement learning for financial signal representation and trading. *IEEE Transactions on Neural Networks and Learning Systems*, 28(3): 653–664, 2017. doi: 10.1109/TNNLS.2016.2522401. URL https://doi.org/10.1109/TNNLS.2016.2522401. First published online in 2016.

\[11\] Li Dong and Haichao Zheng. Soft imitation reinforcement learning with value decomposition for portfolio management. *Applied Soft Computing*, 151:111108, 2024. doi: 10.1016/j.asoc.2023.111108. URL https: //www.sciencedirect.com/science/article/pii/S1568494623011262.

\[12\] Adam N. Elmachtoub and Paul Grigas. Smart “predict, then optimize”. *Management Science*, 68(1):9–26, 2022. URL https://arxiv.org/abs/1710.08005.

\[13\] Scott Fujimoto, Herke van Hoof, and David Meger. Addressing function approximation error in actor-critic methods. In *International Conference on Machine Learning*, 2018.

\[14\] Nicolae Gârleanu and Lasse Heje Pedersen. Dynamic trading with predictable returns and transaction costs. *The Journal of Finance*, 68(6):2309–2340, 2013. doi: 10.1111/jofi.12080. URL https://docs.lhpedersen. com/DynamicTrading.pdf.

\[15\] Shihao Gu, Bryan Kelly, and Dacheng Xiu. Empirical asset pricing via machine learning. *The Review of* *Financial Studies*, 33(5):2223–2273, 2020. doi: 10.1093/rfs/hhaa009. URL https://dachxiu.chicagobooth. edu/download/ML\_BKP.pdf.

\[16\] Tuomas Haarnoja, Aurick Zhou, Pieter Abbeel, and Sergey Levine. Soft actor-critic: Off-policy maximum entropy deep reinforcement learning with a stochastic actor. In *International Conference on Machine* *Learning*, 2018.

\[17\] Haeun Jeon, Seunghoon Choi, Hyunglip Bae, Yongjae Lee, and Woo Chang Kim. Decision-focused sparse tangent portfolio optimization. In *Proceedings of the 43rd International Conference on Machine Learning*, volume 306 of *Proceedings of Machine Learning Research*, 2026. URL https://arxiv.org/abs/2607.00581.

\[18\] Yifu Jiang, Jose Olmo, and Majed Atwi. Deep reinforcement learning for portfolio selection. *Global Finance* *Journal*, 62:101016, 2024. doi: 10.1016/j.gfj.2024.101016. URL https://www.sciencedirect.com/science/ article/pii/S1044028324000887.

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

\[19\] Zhengyao Jiang, Dixing Xu, and Jinjun Liang. A deep reinforcement learning framework for the financial portfolio management problem, 2017. URL https://arxiv.org/abs/1706.10059.

\[20\] Ming Jin, Shiyu Wang, Lintao Ma, Zhixuan Chu, James Y. Zhang, Xiaoming Shi, Pin-Yu Chen, Yuxuan Liang, Yuan-Fang Li, Shirui Pan, and Qingsong Wen. Time-LLM: Time series forecasting by reprogramming large language models. In *International Conference on Learning Representations*, 2024. URL https://arxiv.org/ abs/2310.01728.

\[21\] Zura Kakushadze. 101 formulaic alphas, 2016. URL https://arxiv.org/abs/1601.00991.

\[22\] Jinkyu Kim, Hyunjung Yi, Mogan Gim, Donghee Choi, and Jaewoo Kang. DeepAries: Adaptive rebalancing interval selection for enhanced portfolio selection. In *Proceedings of the 34th ACM International Conference* *on Information and Knowledge Management*, 2025.

\[23\] Jiahao Li, Yong Zhang, Xingyu Yang, and Liangwei Chen. Online portfolio management via deep re- *Information Processing & Management*, 60(3):103247, inforcement learning with high-frequency data. 2023. doi: 10.1016/j.ipm.2022.103247. URL https://www.sciencedirect.com/science/article/pii/ S030645732200348X.

\[24\] Shicheng Li, Jinshan Zhang, and Feng Wang. AlphaGAT: A two-stage learning approach for adaptive portfolio selection. In *Proceedings of the Thirty-Fourth International Joint Conference on Artificial Intelligence*, 2025.

\[25\] Yuante Li, Xu Yang, Xiao Yang, Minrui Xu, Xisen Wang, Weiqing Liu, and Jiang Bian. R&D-Agent-Quant: A multi-agent framework for data-centric factors and model joint optimization, 2025. URL https://arxiv. org/abs/2505.15155.

\[26\] Timothy P. Lillicrap, Jonathan J. Hunt, Alexander Pritzel, Nicolas Heess, Tom Erez, Yuval Tassa, David Silver, and Daan Wierstra. Continuous control with deep reinforcement learning. In *International Conference on* *Learning Representations*, 2016.

\[27\] Yaron Lipman, Ricky T. Q. Chen, Heli Ben-Hamu, Maximilian Nickel, and Matt Le. Flow matching for generative modeling, 2022. URL https://arxiv.org/abs/2210.02747.

\[28\] Haotian Liu, Chunyuan Li, Qingyang Wu, and Yong Jae Lee. Visual instruction tuning. In *Advances in* *Neural Information Processing Systems*, 2023.

\[29\] Jie Liu, Gongye Liu, Jiajun Liang, Yangguang Li, Jiaheng Liu, Xintao Wang, Pengfei Wan, Di Zhang, and Wanli Ouyang. Flow-GRPO: Training flow matching models via online RL, 2025. URL https://arxiv.org/ abs/2505.05470.

\[30\] Xiao-Yang Liu, Hongyang Yang, Qian Chen, Runjia Zhang, Liuqing Yang, Bowen Xiao, and Christina Dan Wang. FinRL: A deep reinforcement learning library for automated stock trading in quantitative finance, 2020. URL https://arxiv.org/abs/2011.09607.

\[31\] Yong Liu, Tengge Hu, Haoran Zhang, Haixu Wu, Shiyu Wang, Lintao Ma, and Mingsheng Long. iTransformer: Inverted transformers are effective for time series forecasting, 2023. URL https://arxiv.org/ abs/2310.06625.

\[32\] Ryan Lowe, Yi Wu, Aviv Tamar, Jean Harb, Pieter Abbeel, and Igor Mordatch. Multi-agent actor-critic for mixed cooperative-competitive environments. In *Advances in Neural Information Processing Systems*, 2017.

\[33\] Harry Markowitz. Portfolio selection. *The Journal of Finance*, 7(1):77–91, 1952. doi: 10.1111/j.1540-6261.1952. tb01525.x. URL https://doi.org/10.1111/j.1540-6261.1952.tb01525.x.

\[34\] Volodymyr Mnih, Koray Kavukcuoglu, David Silver, Andrei A. Rusu, Joel Veness, Marc G. Bellemare, Alex Graves, Martin Riedmiller, Andreas K. Fidjeland, Georg Ostrovski, et al. Human-level control through deep reinforcement learning. *Nature*, 518(7540):529–533, 2015.

\[35\] Volodymyr Mnih, Adrià Puigdomènech Badia, Mehdi Mirza, Alex Graves, Timothy Lillicrap, Tim Harley, David Silver, and Koray Kavukcuoglu. Asynchronous methods for deep reinforcement learning. In *International Conference on Machine Learning*, 2016.

\[36\] John Moody and Matthew Saffell. Learning to trade via direct reinforcement. *IEEE Transactions on* *Neural Networks*, 12(4):875–889, 2001. doi: 10.1109/72.935097. URL https://people.idsia.ch/~juergen/ rnnaissance2003talks/MoodySaffellTNN01.pdf.

*arXiv preprint*

\[37\] NVIDIA. GR00T N1: An open foundation model for generalist humanoid robots. *arXiv:2503.14734*, 2025.

\[38\] Arishi Orra, Himanshu Choudhary, and Manoj Thakur. Learning stock trading policies via barycenter-based adversarial inverse reinforcement learning. *arXiv preprint arXiv:2608.15770*, 2026.

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

\[39\] Chaofan Pan, Lingfei Ren, Linbo Xiong, Yonghao Li, Wei Wei, and Xin Yang. Regime-adaptive continual learning for portfolio management. In *Proceedings of the 32nd ACM SIGKDD Conference on Knowledge* *Discovery and Data Mining*, 2026.

\[40\] William Peebles and Saining Xie. Scalable diffusion models with transformers, 2022. URL https://arxiv. org/abs/2212.09748.

\[41\] Molei Qin, Shuo Sun, Wentao Zhang, Haochong Xia, Xinrun Wang, and Bo An. EarnHFT: Efficient hierarchical reinforcement learning for high frequency trading. In *Proceedings of the AAAI Conference on* *Artificial Intelligence*, 2024.

\[42\] Molei Qin, Xinyu Cai, Yewen Li, Haochong Xia, Chuqiao Zong, Shuo Sun, Xinrun Wang, and Bo An. FineFT: Efficient and risk-aware ensemble reinforcement learning for futures trading. In *Proceedings of the 32nd* *ACM SIGKDD Conference on Knowledge Discovery and Data Mining*, 2026.

\[43\] Allen Z. Ren, Justin Lidard, Lars L. Ankile, Anthony Simeonov, Pulkit Agrawal, Anirudha Majumdar, Benjamin Burchfiel, Hongkai Dai, and Max Simchowitz. Diffusion policy policy optimization. In *International* *Conference on Learning Representations*, 2025. URL https://arxiv.org/abs/2409.00588.

\[44\] John Schulman, Filip Wolski, Prafulla Dhariwal, Alec Radford, and Oleg Klimov. Proximal policy optimization algorithms, 2017. URL https://arxiv.org/abs/1707.06347.

\[45\] Zhihong Shao, Peiyi Wang, Qihao Zhu, Runxin Xu, Junxiao Song, Xiao Bi, Haowei Zhang, Mingchuan Zhang, Y. K. Li, Y. Wu, and Daya Guo. DeepSeekMath: Pushing the limits of mathematical reasoning in open language models, 2024. URL https://arxiv.org/abs/2402.03300.

\[46\] Yu Shi, Zongliang Fu, Shuo Chen, Bohan Zhao, Wei Xu, Changshui Zhang, and Jian Li. Kronos: A foundation model for the language of financial markets, 2025. URL https://arxiv.org/abs/2508.02739.

\[47\] Mohit Shridhar, Lucas Manuelli, and Dieter Fox. CLIPort: What and where pathways for robotic manipulation. In *Conference on Robot Learning*, 2021.

\[48\] Chen-Hui Song, Shuoling Liu, and Liyuan Chen. The label horizon paradox: Rethinking supervision targets in financial forecasting. In *Proceedings of the 43rd International Conference on Machine Learning*, volume 306 of *Proceedings of Machine Learning Research*, 2026. URL https://arxiv.org/abs/2602.03395.

\[49\] Zifan Song, Kaitao Song, Guosheng Hu, Ding Qi, Junyao Gao, Xiaohua Wang, Dongsheng Li, and Cairong Zhao. Trade in minutes! rationality-driven agentic system for quantitative financial trading. In *International* *Conference on Learning Representations*, 2026. URL https://arxiv.org/abs/2510.04787.

\[50\] Yejun Soun, Hosung Lee, Suyoung Park, and U Kang. STABLE: Shift-tolerant allocation via In *International Conference on Learn-* black-litterman using conditional diffusion estimates. *ing Representations*, 2026. URL https://proceedings.iclr.cc/paper\_files/paper/2026/hash/ 4d4dbc5c955c5d273eed12d565335068-Abstract-Conference.html.

\[51\] Ziyi Tang, Zechuan Chen, Jiarui Yang, Jiayao Mai, Yongsen Zheng, Keze Wang, Jinrui Chen, and Liang Lin. AlphaAgent: LLM-driven alpha mining with regularized exploration to counteract alpha decay, 2025. URL https://arxiv.org/abs/2502.16789.

\[52\] Yinjie Wang, Xuyang Chen, Xiaolong Jin, Mengdi Wang, and Ling Yang. OpenClaw-RL: Train any agent simply by talking, 2026. URL https://arxiv.org/abs/2603.10165.

\[53\] Jize Xie, Haomiao Wu, Qiang Chen, Xiu Su, and Yi Chen. Decision-weighted flow matching for contextual stochastic optimization, 2026. URL https://arxiv.org/abs/2606.16790.

\[54\] Chao Yu, Akash Velu, Eugene Vinitsky, Jiaxuan Gao, Yu Wang, Alexandre Bayen, and Yi Wu. The surprising effectiveness of PPO in cooperative multi-agent games. In *Advances in Neural Information Processing Systems* *Datasets and Benchmarks Track*, 2022.

\[55\] Shuo Yu, Hongyan Xue, Xiang Ao, Feiyang Pan, Jia He, Dandan Tu, and Qing He. Generating synergistic formulaic alpha collections via reinforcement learning. In *Proceedings of the 29th ACM SIGKDD Conference* *on Knowledge Discovery and Data Mining*, pages 5476–5486, 2023. doi: 10.1145/3580305.3599831. URL https://arxiv.org/abs/2306.12964.

\[56\] Yangyang Yu, Zhiyuan Yao, Haohang Li, Zhiyang Deng, Yuechen Jiang, Yupeng Cao, Zhi Chen, Jordan W. Suchow, Zhenyu Cui, Rong Liu, Zhaozhuo Xu, Denghui Zhang, Koduvayur Subbalakshmi, Guojun Xiong, Yueru He, Jimin Huang, Dong Li, and Qianqian Xie. FinCon: A synthesized LLM multi-agent system with conceptual verbal reinforcement for enhanced financial decision making. In *Advances in* *Neural Information Processing Systems*, 2024. URL https://proceedings.neurips.cc/paper/2024/hash/ f7ae4fe91d96f50abc2211f09b6a7e49-Abstract-Conference.html.

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

\[57\] Tonghe Zhang, Chao Yu, Sichang Su, and Yu Wang. ReinFlow: Fine-tuning flow matching policy with online reinforcement learning. In *Advances in Neural Information Processing Systems*, 2025. URL https: //arxiv.org/abs/2505.22094.

\[58\] Zihao Zhang, Stefan Zohren, and Stephen Roberts. Deep reinforcement learning for trading. *The Journal of* *Financial Data Science*, 2(2):25–40, 2020. doi: 10.3905/jfds.2020.1.030. URL https://arxiv.org/abs/1911. 10107.

\[59\] Zihao Zhang, Stefan Zohren, and Stephen Roberts. Deep learning for portfolio optimization. *The Journal of* *Financial Data Science*, 2(4):8–20, 2020.

\[60\] Ziliang Zhang, Tianming Zhao, and Albert Y. Zomaya. Online portfolio selection with ML predictions. In *Advances in Neural Information Processing Systems*, 2025. URL https://doi.org/10.52202/085713-2762.

\[61\] Tian Zhou, Peisong Niu, Xue Wang, Liang Sun, and Rong Jin. One fits all: Power general time series analysis by pretrained LM. In *Advances in Neural Information Processing Systems*, 2023. URL https://arxiv. org/abs/2302.11939.

\[62\] Chuqiao Zong, Chaojie Wang, Molei Qin, Lei Feng, Xinrun Wang, and Bo An. MacroHFT: Memory augmented context-aware reinforcement learning on high frequency trading. In *Proceedings of the 30th* *ACM SIGKDD Conference on Knowledge Discovery and Data Mining*, 2024.

\[63\] Chuqiao Zong, Molei Qin, Haochong Xia, and Bo An. ArchetypeTrader: Reinforcement learning for selecting and refining learnable strategic archetypes in quantitative trading. In *Proceedings of the AAAI* *Conference on Artificial Intelligence*, 2026.

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

## A. Mathematical Clarifications

**A.1. A no-trade condition under uninformative expected returns**

Consider a one-period decision from a zero book with conditional expected return vector µ ∈R*N*, proportional

trading cost κ∥*w*∥1, and risk penalty Ψ(*w*) ≥0 satisfying Ψ(0) = 0. Let the feasible set contain zero, and define

*J*(*w*) = µ⊤*w* −κ∥*w*∥1 −Ψ(*w*). (6)

If ∥µ∥∞≤κ, zero is a global maximizer of this objective. Indeed, Hölder’s inequality gives

*J*(*w*) ≤(∥µ∥∞−κ)∥*w*∥1 −Ψ(*w*) ≤0 = *J*(0). (7)

This elementary observation also holds after restricting the feasible set to dollar-neutral books. It motivates

biasing initial portfolio proposals toward useful trading behavior.

A related optimization issue is that a group of identical zero books receives identical rewards, yielding zero

group-relative advantages. The reward-driven surrogate then provides no directional signal for that group. This

does not make zero an absorbing state in general: stochastic exploration, nonzero categorical probability mass,

and reference regularization can still change a policy. The reported zero-book outcomes concern alternative

action heads refined after IL; Section 5.2 reports the control without imitation.

**A.2. Dollar neutrality, factor neutrality, and execution rounding**

For *P* = *I* −**11**⊤/*N*, *P*2= *P* and 1⊤*P* = 0. Consequently, the continuous decoder in Equation 1 maps every latent

to the dollar-neutral subspace. If asset returns follow *r* = β*f* + *u*, however, portfolio factor exposure is *w*⊤β.

This need not vanish when *w*⊤1 = 0. For example, *w* = (*a*, −*a*) and β = (2, 1) give *w*⊤β = *a*. Dollar neutrality

therefore cannot certify beta neutrality, sector neutrality, or bounded drawdown.

Rounding each position to a grid of width *q* in allocation units can also introduce a residual net position. With

fixed notional *A*, nearest-grid rounding gives the loose bound |1⊤b*w*| ≤*Nq*/(2*A*), assuming no additional clipping.

The recorded *A* = 10 and *q* = 0.1 correspond to 0.01 increments in normalized portfolio weights. Single-name

clipping in the teacher or factor pipeline may additionally alter neutrality. Exact deployed neutrality would

require a final feasible projection, which is not assumed in the reported implementation.

## B. Implementation and Training Details

**B.1. Market context and demonstration construction**

The reference universe chooses the top 20 assets by trailing 60-day traded amount and reconstitutes weekly

on Sunday. The reference strategy first computes a signal for each asset, then applies its allocation pipeline:

temporal smoothing over 24 hourly bars, volatility scaling with target 0.05, a gross allocation cap of 10 units, a

per-name clip of ±2 units, and a 0.1-unit execution grid. Demonstrations are the resulting allocations divided

by fixed notional *A* = 10.

**AgenticAlpha.** AgenticAlpha is built only from training data. AlphaGen \[55\] and AlphaSAGE \[6\] each mine a

set of alphas on the training period and combine them linearly. AgenticAlpha then combines the two methods

at the portfolio level: the AlphaGen alphas and the AlphaSAGE alphas each manage half of the capital, and the

two halves form one portfolio that passes through the allocation pipeline above. Table 8 lists the five alphas

with the largest absolute weights from each method; window lengths are in hourly bars, and the AlphaGen

grammar writes them with the suffix d. We will release all the original alphas. Table 9 compares the teacher

with AllocFlow: imitation alone stays below the teacher, because it is trained to match the teacher’s books

rather than its return and serves as the starting distribution for RL, and RL then surpasses the teacher on every

metric.

The model encoder uses window-normalized OHLCV and derived amount channels, with normalized values

clipped to \[−5, 5\]. The recent eight coarse and eight fine token states are pooled separately for each asset. Their

summaries, a cross-asset market summary, asset identity embeddings, and calendar information condition the

action head. The implementation reads encoder width from the loaded checkpoint configuration. We use the

Kronos-base checkpoint in our implementation.

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

**Table 8 |** The five AlphaGen and five AlphaSAGE alphas with the largest absolute weights in AgenticAlpha.

Source Alpha expression Weight

AlphaGen +0.1494 Ref(Greater($vwap,-2.0),1d) −0.1476

AlphaGen WMA(Greater(Div(-5.0,Std(Greater($low,-0.5),48d)),-0.01),12d)

AlphaGen +0.0207 Log($vwap) −0.0049

AlphaGen Less(2.0,Greater(Less(Greater($open,Mul($vwap,-2.0)),1.0),$open))

AlphaGen +0.0020 Sub($volume,Max(Greater(Div(5.0,$volume),0.01),1d))

AlphaSAGE +0.0238 Div(Pow(Less($open,5.0),$high),$volume) −0.0229

AlphaSAGE TsMad(Add(-5.0,Mul(TsDiv($volume,12),10.0)),48)

AlphaSAGE +0.0218 TsRank(Sub(-30.0,$high),120) −0.0192

AlphaSAGE TsStd(TsDiv(Rank(Mul(0.01,Mul(Abs($vwap),-0.5))),120),120) −0.0188

AlphaSAGE Sign(Mul(-1.0,TsDelta($vwap,336)))

**Table 9 |** Teacher, imitation, and refined policy on the same ledger with a 5 bps fee.

Return ↑ MDD ↓ Sharpe ↑ Calmar ↑

Policy

AgenticAlpha (teacher) 33.92 19.57 1.472 1.733

AllocFlow after IL 27.79 29.10 0.954 0.955 **51.38** ±2.04 **12.81** ±1.51 **2.192** ±0.086 **4.043** ±0.379

AllocFlow after IL + Flow-GRPO

**B.2. Supervised auxiliary objectives**

Let *h*(*u*) denote the unit-threshold Huber loss: *h*(*u*) = *u*2/2 for |*u*| \< 1 and |*u*| −1/2 otherwise. For a nonempty

demonstrated book, define b*w* = *P*b*a*/*c* and let *d*θ(*X*) be the auxiliary direct-score output, with *w*dir= *Pd*θ(*X*)/*c*. The

portfolio auxiliary terms are

![Equation 4](assets/allocflow-end-to-end-portfolio-trading-action-generation-from-raw-market-data-53e64132/eq-04.png)

1

weight =

*h*(*cwjcw* *j*)

*j*

*N*

,

![Equation 5](assets/allocflow-end-to-end-portfolio-trading-action-generation-from-raw-market-data-53e64132/eq-05.png)

gross = *h*(*cw*1*cw*1) ,

![Equation 6](assets/allocflow-end-to-end-portfolio-trading-action-generation-from-raw-market-data-53e64132/eq-06.png)

1

score =

*cw* *h*(*cw*dir *j*) *j*

*j*

*N*

.

They supervise action-scaled weights, so their magnitude is comparable to the flow loss. Empty demonstrated

books are excluded from these three auxiliary averages in the allocation-target path. The ranking term averages

over pairs whose teacher weight gap exceeds 0.01:

![Equation 7](assets/allocflow-end-to-end-portfolio-trading-action-generation-from-raw-market-data-53e64132/eq-07.png)

rank =(*i*,*j*):|*w* 1 + exp{sign(*w* *iw* *j*)(*wiwj*)} log .

*iw* *j*|\>0.01

Flow time is sampled as τ = 0.999(1−*U*) with *U* ∼Beta(1.5, 1.0), and the velocity network uses 1,000 time buckets.

These objectives encourage fidelity but do not force the neural policy to reproduce the teacher’s temporal

smoothness or executed turnover.

**B.3. Stochastic flow transitions and loss normalization**

For *K* transitions, let ∆= 1/*K*, τ*k* = *k*/*K*, and *sk* = 1 −τ*k*, for *k* = 0, . . . , *K* −1. Set *dk* = τ*k* for *k* \> 0, and *d*0 = 1/*K*.

With noise coefficient ν = 0.7, the implemented stochastic flow sampler uses

![Equation 8](assets/allocflow-end-to-end-portfolio-trading-action-generation-from-raw-market-data-53e64132/eq-08.png)

*k* =

*sk*/*dk*,

12 *k* 2*sk*

1 +2 *kk*

+ *v*(*zk*,*k*; *X*) 2*sk*

![Equation 9](assets/allocflow-end-to-end-portfolio-trading-action-generation-from-raw-market-data-53e64132/eq-09.png)

*m*(*zk*,*k*) = *zk*

∆,

![Equation 10](assets/allocflow-end-to-end-portfolio-trading-action-generation-from-raw-market-data-53e64132/eq-10.png)

*zk*+1 = *m*(*zk*,*k*) +*k*

ξ*k* ∼N(0, *I*).

∆ξ*k*,

All evaluated transitions occur before τ = 1, avoiding the terminal singularity. Setting ν = 0 recovers an Euler

update. The training sampler uses ten stochastic transitions; deployed inference uses four deterministic Euler

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

transitions conditional on a seeded initial Gaussian latent. Thus deterministic inference refers to repeatability

for a given timestamp seed, not zero initial noise.

The scalar transition statistic is

*N*

![Equation 11](assets/allocflow-end-to-end-portfolio-trading-action-generation-from-raw-market-data-53e64132/eq-11.png)

(*zk*+1,*jm*,*j*)2

= 1

log(*k*

22 *k*

*N*

*j*=1

)1

2 log(2) .

Consequently, *q* = exp(ℓθ −ℓold) is the *N*th root of the full joint transition likelihood ratio. This dimension

normalization changes the clipped surrogate and must be retained in a reproduction. It should not be interpreted

as an exact untempered joint-policy likelihood-ratio estimator.

The two clipped surrogates in Equation 5 share the definition

C(*q*, *a*) = −min{*qa*, clip(*q*, 1 −δ, 1 + δ)*a*},

![Equation 12](assets/allocflow-end-to-end-portfolio-trading-action-generation-from-raw-market-data-53e64132/eq-12.png)

S*i*,*k* clip(*i*,*k* δ = 10−3. old,5, 5)

*Bi*,*k* = sg ,

Here sg stops gradients through the reference advantage. Both surrogates use the same sampled transition and

dimension-normalized ratio, but their advantages express different preferences: realized portfolio reward for

*Ai*, and relative reference-policy support for *Bi*,*k*.

The separate reference term in Equation 5 is

K*k* =∥*m*θ −*m*S∥2 = 2 2*N*γ2 *k*

![Equation 13](assets/allocflow-end-to-end-portfolio-trading-action-generation-from-raw-market-data-53e64132/eq-13.png)

(*m*,2 *kI*)(*m*S,2 *kI*)

*N D*KL .

It is a scaled Gaussian divergence, because the denominator uses the diffusion coefficient rather than the full

transition variance. The OPD surrogate uses a detached difference of teacher and old-policy log densities on

the same sampled transition. This log-density-difference advantage follows the on-policy distillation pattern

used in OpenClaw-RL \[52\]; here the reference is a frozen IL trading policy, without hindsight textual hints. The

reference variant does not use an EMA teacher or noise-only optimization. Dropout is disabled during both

stochastic rollout and likelihood recomputation, while gradients update the action head.

Training begins with historical contexts and causal strategy allocations. The frozen backbone encodes each

context, and Equation 3 trains the action head before a copy is retained as θS. Refinement samples eight

old-policy stochastic paths per context and stores their states and mean log densities. Terminal portfolios are

decoded, rescaled to gross 0.85, and scored on the forward return window. After computing group-relative

advantages, the trainable and reference heads recompute the sampled transition densities. Equation 5 averages

over contexts, candidates, and ten transitions to update the action head.

Deployment retains this head but uses the shorter deterministic integration path. A timestamp seeds the

initial Gaussian latent; four Euler steps generate the action, which is centered and divided by *c* = 10. The

rounded target enters the next ledger bar. Distinguishing the scoring and deployment paths matters: the former

compares fixed candidate books over a local horizon, whereas the latter produces a sequence whose position

changes incur fees.

**B.4. Closed-loop variant and deployment-aligned objectives**

We start from one of the Flow-GRPO policies and give its action head the current holdings as an additional

input. For each asset, six holdings features (the position, its signed logarithm, whether the asset is held, and

the gross and net exposure of the book) are embedded by a two-layer MLP and added to the action token of that

asset. The last layer of this MLP is zero-initialized, so training starts exactly from the trained policy. Training

runs for 2000 steps with a learning rate of 10−5and a batch size of 16. Table 10 compares this closed-loop variant

and the deployment-aligned rewards of Section 5.5.

**B.5. Gaussian one-pass Transformer**

The one-pass Transformer of Table 2 is a bidirectional stochastic Transformer policy with about 1.0B parameters,

matched to the flow head and reading the same tokens. It outputs a mean book µ and samples actions from

N(µ, σ2*I*). Its stage 2 uses the same GRPO code as the flow head, with eight candidates per state, the same 24-bar

gross-normalized Sharpe reward, the same clipping, KL, and distillation terms, and 2000 steps; the σ = 0.2 run

is the one reported in Table 2(a). The settings other than σ = 0.4 trade about three times the book per day.

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

**Table 10 | Deployment-aligned objectives.** The alternatives are single runs with the same seed as the closed-loop variant;

AllocFlow is reported as in Table 1.

MDD ↓ Sharpe ↑ Calmar ↑

Training objective TO

AllocFlow (gross-normalized Sharpe) 12.81 2.192 4.043 1.976

Sharpe scaled by gross exposure 18.1 1.76 2.76 2.07

Sharpe after fees 26.0 1.37 1.98 1.30 **2.15** **4.59**

Closed loop with holdings input 11.9 1.38

**B.6. Recorded configuration and reproducibility boundaries**

**Table 11 |** Training and inference configuration.

Component Recorded setting

Market cadence / universe Hourly; dynamic top 20; weekly reconstitution

Backbone Frozen Kronos-base with its base tokenizer

Main flow head 32 layers; 32 attention heads; head dimension 48; about 1.03B parameters 0.2; 0.999(1 −*U*), *U* ∼Beta(1.5, 1.0); 1,000 time buckets

IL dropout / time sampling *c* = 10; grid 0.1 allocation units for notional 10

Action scale / execution grid

IL auxiliary coefficients Score 1.0; weight 0.5; ranking 0.05; gross 0.1

RL sampler 8 candidates; 10 stochastic transitions; noise coefficient 0.7 Ratio clip 10−3; advantage clip 5; reference coefficient 0.004; OPD 0.1

RL objective

Inference 4 Euler steps; timestamp-seeded initial noise

Execution cost 5 bps per absolute traded weight; net daily metrics

## C. Accounting and Comparison Details

**C.1. Ledger metrics and timing**

Let b*wt* denote the grid-rounded target generated from bars available through *t*, with zero weight outside the

eligible universe. In the reported lagged target-weight ledger, the target becomes the position for the following

bar. A normalized expression for the accounting is

*gt*+1 = b*w*⊤ *ut*+1 = ∥b*wt* −b*wt*−1∥1, *nt*+1 = *gt*+1 −0.0005*ut*+1. *trt*+1, (18)

This describes the fixed-notional target-change convention: turnover is measured on changes of the target book.

For each day *d*, aggregate *nd* =P

*t*∈*dnt*, *ud* = P

*t*∈*dut*, and let *D* be the number of evaluated days. Then

*D*

*D*

![Equation 14](assets/allocflow-end-to-end-portfolio-trading-action-generation-from-raw-market-data-53e64132/eq-14.png)

*n* TO = 1 *s*(*n*),

365

AnnRet = 365

*nd*, Sharpe =

*D*

*d*=1

*d*

*ud*,

*D*

*d*=1

Calmar = AnnRet 0≤*a*≤*b*≤*D*(*Ca* −*Cb*),

*nj*, MDD = max

X

*Cd* =

*j*=1

MDD , (20)

with *C*0 = 0. Metrics use zero as the risk-free benchmark. A zero-book run has no economically meaningful

Sharpe or Calmar; our tables report both as No Trade (NT). All such entries are explicitly described as no-trade

outcomes.

Native data alignment yields 423–425 evaluation days across methods. A common arithmetic metric convention

does not equalize fills, rebalancing, or asset availability. Additive drawdown can exceed 100% in this bookkeep-

ing, as seen for some negative baselines; those values should not be read as feasible continuation of a funded

account after insolvency.

Training rewards use fixed candidate weights over *H* forward hourly returns. The code’s after-cost variants

compare the candidate with the model’s deterministic previous-bar portfolio, computed without gradients, and

penalize this change. This is different from replaying an entire future sequence of hourly decisions and their

rebalancing costs.

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

**C.2. The 2026 out-of-sample period**

Table 12 compares the original test with the new period from January to June 2026, evaluated with the same

trained policy without retraining. The 2026 evaluation also settles funding for every contract on its own 4-hour

or 8-hour schedule, using the funding history published by the exchange; on the original test, settling funding

in this way keeps every metric within its variation across seeds.

**Table 12 | Out-of-sample periods.** The 2026 period is evaluated with the same trained policy, without retraining.

Return ↑ MDD ↓ Sharpe ↑ Calmar ↑

Out-of-sample period

Nov 2024–Dec 2025 (Table 1) 51.38 ±2.04 12.81 ±1.51 2.192 ±0.086 4.043 ±0.379 **62.53** **12.77** **2.06** **4.90**

Jan–Jun 2026 (new)

**C.3. Trading fees and bid-ask spread**

The 5 bps fee is the maximum over the actual base-tier fees of major perpetual-futures venues, centralized and

decentralized, and the fees used in prior crypto trading papers (Table 13). Higher volume tiers, fee discounts

(10% when paying in BNB on Binance, up to 40% for staking on Hyperliquid), and maker orders only lower the

venue rates. Our backtest therefore uses the most conservative setting: it charges the base-tier taker fee on

every change of the target book at every hourly rebalance, although a policy that trades toward a target book

can execute with limit orders at a maker fee of at most 2 bps. All methods in the paper are evaluated with the

same fee.

AllocFlow trades high-volume USD-margined perpetual contracts on Binance, re-selected every week by their

trading volume over the past 60 days. These contracts have deep order books and are typically quoted at a

spread of one tick. Half a tick corresponds to 0.24 bps of price for the median traded asset-hour, less than 5% of

the 5 bps fee charged on every unit of traded weight (0.44 bps when weighted by traded volume and 0.006 bps

for BTC).

**Table 13 |** Trading fees. Left: base-tier perpetual-futures fees of major venues. Right: fees per trade in published crypto

trading papers.

Venue Type Taker Maker

Paper Market Fee

Binance USD-M CEX 5.0 2.0

OKX CEX 5.0 2.0

Hyperliquid DEX 4.5 1.5

Coinbase International CEX 4.0 2.0

Borrageiro et al. \[4\] BitMEX perpetual, 5 min

EarnHFT \[41\] Binance, second-level

MacroHFT \[62\] Binance, minute-level

ArchetypeTrader \[63\] crypto long-short, 10 min

FineFT \[42\] Binance perpetual, 5 min

AllocFlow (ours) crypto perpetual, 1 h

**C.4. Pure-RL baselines**

We train three recent methods, MARS \[7\], ReCAP \[39\], and DeepAries \[22\], and eight classic RL algorithms from

scratch on our data. Each method uses its published architecture and hyper-parameters, adapted to our rotating

universe, with the same data, split, fee, and ledger as AllocFlow. Methods that are long-only by design are kept

long-only. For each classic algorithm we train long-only and long-short variants (19 agents in total) and report

the better one, which is long-only in every case (Table 14).

**C.5. Direct differentiable optimization**

Table 15 lists the four DRaFT settings of Section 5.5. The loss combines the Sharpe reward with an L1 anchor to

the IL book and a penalty on gross exposure; all runs start from the same IL checkpoint, back-propagate the

gross-normalized 24-bar Sharpe through the deterministic 4-step ODE for 2000 steps; Flow-GRPO is reported as

in Table 1. Policy gradients are preferable for three reasons. First, Flow-GRPO only needs reward values, so it

also applies to rewards computed on books rounded to the execution grid, such as the deployed after-fee P&L,

which provide no useful pathwise gradient. Second, each pathwise gradient follows a single realized 24-hour

price path and pushes the book toward whatever that path rewarded, so a larger reward weight mainly raises

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

**Table 14 |** Pure-RL trading methods trained from scratch. Returns are annualized arithmetic returns on fixed notional, so

very high turnover with the fee can exceed −100%.

Return ↑ MDD ↓ Sharpe ↑

Method

MARS \[7\] 25.9 52.3 0.50 −13.1 −0.15

DeepAries \[22\] 89.1 −253.1 −2.03

ReCAP \[39\] 409.5 −19.4 −0.23

DDPG \[26\] 83.9 −35.9 −0.41

PPO \[44\] 106.3 −55.8 −0.63

A2C \[35\] 129.2 −59.3 −0.67

SAC \[16\] 130.0 −80.5 −0.91

TD3 \[13\] 151.1 −6.8 −0.10

MADDPG \[32\] 45.3 −48.3 −0.58

MAPPO \[54\] 114.3 −76.7 −1.06

DQN \[34\] 129.4

BTC buy-and-hold 23.8 37.7 0.55

**51.38** ±2.04 **12.81** ±1.51 **2.192** ±0.086

AllocFlow (IL + Flow-GRPO)

turnover, to 3.59 and 4.50 per day in DRaFT 2 and 4; group-relative scoring instead standardizes rewards within

each group and clips the advantage, which makes it robust to heavy-tailed returns. Third, the stochastic sampler

that generates diverse candidate books also provides the closed-form likelihoods that Flow-GRPO optimizes.

**Table 15 |** Direct differentiable optimization (DRaFT) versus Flow-GRPO from the same IL checkpoint.

Calmar ↑ Sharpe ↑

Setting Learning rate Reward weight Anchor weight TO

IL start – – – 0.955 0.954 1.143 10−5

DRaFT 1 0.1 1.0 1.14 1.07 1.17 10−5

DRaFT 2 1.0 1.0 1.04 0.87 3.59 5 × 10−5

DRaFT 3 0.1 1.0 1.74 1.41 1.19 10−5

DRaFT 4 1.0 0.1 0.95 0.80 4.50

**4.043** **2.192**

Flow-GRPO (ours) – – – 1.976

## D. Additional Related Context

The decision to generate a portfolio does not remove the established connections between forecasting, control,

and execution. Formulaic alphas \[21\] remain useful interpretable signals and can supply strategy demon-

strations. Dynamic trading theory explicitly models the cost of adjusting toward a target \[14\], while deep

hedging learns actions under trading constraints \[5\]. These connections highlight a distinction within direct

action learning: choosing a target book and choosing the cost-aware path to that book are related but different

problems. Our evaluated policy learns the former, and its sequence is assessed through a fee-charging ledger.

Section 5.5 shows that holdings-conditioned control extends AllocFlow directly.

Related preprints study adjacent problems. Adversarial inverse-RL trading uses demonstrations from multiple

behaviors \[38\], and AlphaZeroBeta studies market-neutral portfolio RL \[2\]. Generative portfolio research also

uses diffusion to model market environments \[1\], while decision-weighted flow matching targets distributions

useful for downstream stochastic optimization \[53\]. These works motivate separating what is generated from

how it is used. In AllocFlow, a sample is the joint signed action itself, and the same action model participates in

both imitation and reinforcement. Our empirical analysis consequently examines which action model and

strategy-guided search configuration realize profitable joint decisions.

## E. Terminology

Table 16 defines the financial terms used throughout the paper.

AllocFlow: End-to-End Portfolio Trading Action Generation from Raw Market Data

**Table 16 |** Terminology.

Term Definition

Market data aggregated over one fixed time interval; AllocFlow uses 1-hour

Bar bars.

OHLCV The open, high, low, and close prices and the traded volume within a bar. A financial foundation model \[46\] pretrained to predict the next bar from

Kronos tokenized OHLCV sequences; AllocFlow keeps it frozen and uses its hidden states as features. A futures contract without expiry that can be held long or short; holders of

Perpetual future long and short positions exchange periodic funding payments.

Long-short target book The signed weights over the eligible assets that the policy outputs every hour; positive weights are long positions and negative weights are short positions. The sum of absolute weights, ∥*w*∥1.

Gross exposure

Turnover (TO) The average daily sum of absolute weight changes.

Basis point (bps) 0.01%; a 5 bps fee costs 0.05% of the traded value.

Sharpe ratio Annualized mean of daily net returns divided by their standard deviation.

Maximum drawdown (MDD) The largest peak-to-trough loss of cumulative net return.

Calmar ratio Annualized net return divided by MDD.

Teacher strategy The strategy whose portfolios the action head imitates in stage 1.

## Footnotes

**11h before the top**

teacher signal

right-hand figures: PnL on that coin over the 24h after the turn    |    ribbon rows are the same three books in both panels

**11h before the bottom**
