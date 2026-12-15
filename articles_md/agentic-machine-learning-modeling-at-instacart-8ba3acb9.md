---
title: "Agentic Machine Learning Modeling at Instacart"
source: "Instacart Tech"
source_id: "instacart-tech"
category: "company"
url: "https://tech.instacart.com/agentic-machine-learning-modeling-at-instacart-fb3ecd295ee7?source=rss----587883b5d2ee---4"
author: "Tilman Drerup"
published: "2026-09-03"
fetched_at: "2026-12-14T11:29:31+00:00"
tags: []
---

# Agentic Machine Learning Modeling at Instacart

_Original: https://tech.instacart.com/agentic-machine-learning-modeling-at-instacart-fb3ecd295ee7?source=rss----587883b5d2ee---4_

Press enter or click to view image in full size

[Artificial Intelligence](https://medium.com/tag/artificial-intelligence?source=post_page---header_tags--fb3ecd295ee7------------------------------------------)

[Machine Learning](https://medium.com/tag/machine-learning?source=post_page---header_tags--fb3ecd295ee7------------------------------------------)

[AI](https://medium.com/tag/ai?source=post_page---header_tags--fb3ecd295ee7------------------------------------------)

[AI Agent](https://medium.com/tag/ai-agent?source=post_page---header_tags--fb3ecd295ee7------------------------------------------)

[Instacart](https://medium.com/tag/instacart?source=post_page---header_tags--fb3ecd295ee7------------------------------------------)

[Tilman Drerup](https://medium.com/@tilman.drerup?source=post_page---byline--fb3ecd295ee7------------------------------------------)

14 min read

·

Sep 3, 2026

--

Tilman Drerup, Moe Moazzami, Shih-Ting Lin, Greg Reda (and many more)

## Introduction

At Instacart, artificial intelligence is fundamentally changing the way our machine learning engineers operate. In a prior [blog post](https://tech.instacart.com/how-ai-changes-the-role-of-applied-scientists-895192d5e114), we used one of our teams as a case study to illustrate how the emergence of agents has reshaped what machine learning engineers spend their time on. The post below goes a few levels deeper and zooms in on the machine learning modeling process itself, an area where recent developments in AI-assisted research have opened up exciting new frontiers that we are now actively exploring. Based on the combined insights of a small horde of MLEs, we will share some of the big wins, the disappointments, and the surprises we encountered along the way.

Let’s jump in.

## Big Picture

Machine learning models permeate Instacart’s marketplace, powering everything from search results to replacement recommendations and expected delivery times. Each of these models is carefully built, maintained, and iterated upon by our crafty MLEs. And while the hours spent on modeling tend to be extremely impactful for the company, the process itself is quite time-consuming and requires an MLE to make a myriad of both small and large decisions. These decisions include, among other things, the right modeling architecture, the appropriate choice for a large number of hyperparameters, the feature set to include, or the most suitable loss functions. All of these decisions are often grounded in a fairly lengthy review of the associated literature as well as a good dose of MLE intuition. Unfortunately, given the combinatorial complexity of this problem and the constraints on human time, MLEs can typically only explore a small part of the entire universe of modeling options, often leaving substantial value on the table.

For a few months now, MLEs across Instacart have been exploring the development of methods and tools to tackle this constraint through AI-agent-assisted modeling loops. What follows is a distillation of these efforts to date, what worked across a versatile set of modeling contexts, what surprised us, and what we’re still being cautious about.

## Stylized Setup

Conceptually, our teams treat agent-assisted modeling as a human-in-the loop problem. While our MLEs are in charge of defining the problem to solve and supervising the work, agents are tasked with developing hypotheses to test, coding them up, and evaluating them against pre-defined objectives and constraints. At any given point in time, MLEs can intervene and redirect an agent’s efforts if deemed appropriate.

The diagram illustrates the general approach.

Press enter or click to view image in full size

Infrastructurally, many of our teams leaned heavily on [Griffin](https://tech.instacart.com/introducing-griffin-2-0-instacarts-next-gen-ml-platform-b7331e73b8d7), our in-house ML platform. Griffin made model estimation and evaluation particularly easy and allowed us to deploy substantial computational power for some of our more complex modeling problems. Note that we skip most of the implementation details here but we may return to this topic in a future post. Right now, we are actively working on some exciting new infrastructure to specifically enable such agentic modeling use cases.

## Case Studies

To make this a bit more concrete, let’s look at two case studies of agents attempting their luck with two fairly well-explored modeling problems.

### Delivery Time

The Delivery Time model is a core input to Routing, the part of Instacart’s Fulfillment system that determines how orders can be grouped and sequenced. It predicts the elapsed time for each delivery leg, from a store to the first customer, or between customers in a multi-order batch. Underestimate a leg and a delivery may arrive late; overestimate it and Routing may reject an otherwise efficient multi-order route.

The production baseline of this model is a mature, traffic-aware gradient-boosted tree model that has benefited from years of thoughtful iteration. Its features described geography, customer and store location, time of day, as well as route distance, travel time, and speed. Given this strong baseline, we were genuinely skeptical whether an autonomous research loop could improve materially upon the status quo.

To give agentic modeling a fair shake, we approached this problem like a modeling hackathon, with multiple MLEs running independent autoresearch loops to challenge the status quo, exploring different model families, features, and tuning strategies. To make things comparable, all MLEs worked with the same canonical data snapshot and production baseline, including shared data splits, a clear validation metric, and explicit guardrails.

The results left little doubt that we were on the right path. Though we did some variation across MLEs, a number of them found meaningful improvements over the common baseline, with 3–5% offline improvements in held-out mean absolute error or MAE among the most promising runs. For example, a 30-trial LightGBM search reduced held-out MAE by 3.6% versus production, while a separate tuned-MLP search achieved a 4.8% reduction versus its tree-based baseline. Notice that no single “magic” experiment supplied this gain. Individual agents made progress by formulating distinct hypotheses, learning from failed trials, and compounding several improvements.

The plot below zooms in on one specific run of 30 sequential experiments by one of our agents to illustrate the loop.

Press enter or click to view image in full size

*Figure: Best validation MAE over one 30-experiment run. The plateaus represent ideas the agent tested and rejected; the later drops came from recency weighting, seed averaging, and targeted changes to tree capacity.*

During this particular run, the search unfolded in three broad stages:

- Try different model families. Moving from the production-style histogram-based model to LightGBM produced the largest early step-change. CatBoost was competitive but slower to iterate on, while XGBoost and several other variants underperformed. A separate hypothesis line in multi-gpu training revealed that a neural network with learned categorical embeddings became increasingly competitive as the amount of training data grew.
- Tune the promising architectures. The neural-network branch converged on a deeper MLP with batch normalization and light dropout. A lower Huber-loss threshold also produced a meaningful improvement by reducing the influence of unusually long deliveries. These settings emerged through dozens of trials — the kind of careful, interacting hyperparameter work that is valuable but onerous to perform manually.
- Combine smaller improvements. For LightGBM, the agent found additional gains from weighting recent examples more heavily, averaging models trained with different random seeds, increasing leaf capacity, and adjusting the minimum number of examples per leaf. None was transformative alone, but together they continued pushing down error after the larger architectural gains had been captured.

The above example illustrates the adaptive nature of the agent-assisted modeling process particularly well. Early on, increasing the number of leaves made LightGBM worse, so the agent discarded the change. After seed averaging produced a more stable model, the agent revisited the same idea and this time the extra capacity helped. This ability to adapt and revise the modeling approach based on incoming results is one of the most evident strengths of agent-assisted modeling, closely mimicking how an MLE might approach the same problem. As the next example shows, these abilities extend to somewhat non-standard modeling problems as well.

### Catalog Attribute Extraction

Catalog attribute extraction is the task of extracting structured, filterable claims from product information: Is this product gluten-free? Does it contain wheat? These attributes power experiences such as dietary filters, allergen warnings, and replacement suggestions across the Instacart marketplace. To do this at scale, Instacart leans heavily on LLMs to predict each attribute from a product’s title, description, and ingredient list.

However, even with the help of LLMs, improving upon our categorization used to be an extraordinarily lengthy process that requires, among other things, choosing a suitable model, identifying the appropriate parameterization (e.g., to control the extent of the model’s reasoning before it answers), and — of course — refining the prompt. The latter involves the development of detailed instructions, the covering of edge cases, and the addition of instructive examples. To find the right setup, we used to repeatedly adjust these choices and evaluate the resulting categorization quality. A single round could take up to two hours, and a new attribute would sometimes require up to twenty rounds to converge, turning manual optimization into approximately a week of calendar time.

We were particularly curious about approaching this problem with an agent-driven optimization loop as it differed meaningfully from regular and somewhat easier-to-handle regression-style problems. To do so, we gave the agent the current prompt and model settings, along with a human-labeled evaluation set. In each round, we asked it to analyze the errors, propose and evaluate candidate changes, and retain only those that improved the provided objective.

Below, we show one 25-round optimization run. Starting with GPT-5-mini at low reasoning effort, the agent could choose from a small set of approved models, adjust reasoning effort where supported, and refine the extraction instructions in the prompt. Its objective was to maximize extraction recall (the share of ground-truth attribute values correctly extracted) while keeping precision (the share of extracted values that were correct) above a required floor.

Press enter or click to view image in full size

*Figure: Best accepted extraction recall over 25 optimization rounds. Green steps show setups the agent retained; orange diamonds highlight informative candidates that were rejected.*

As the graph above shows, the agent adapted its strategy as new evidence accumulated, devising and discarding several new hypotheses along the way. Early in the search, the agent tried several prompt revisions, but none produced a result it retained. It then explored potentially more direct levers: reasoning effort and model choice. Increasing reasoning effort improved recall by 2.0 percentage points over the baseline, and switching to GPT-5.4-mini increased the gain to 4.0 points while also improving precision. Encouraged by these gains, the agent tried o4-mini in round 7 and produced a 9.1-point recall gain, but precision fell below the required floor. In round 9, more conservative prompt instructions restored precision above the floor, but the candidate still produced more new errors than it fixed, so the agent rejected it.

With its o4-mini candidates rejected, the agent returned to its best GPT-5.4-mini setup and tested six prompt variants. Conservative changes reduced recall, while recall-oriented changes produced too many false positives. Although none improved the result, the experiments showed that further prompt edits on GPT-5.4-mini were mainly trading recall against precision rather than improving both.

In round 17, the agent connected that lesson with an earlier finding: o4-mini had substantially more recall headroom, but false positives had prevented its candidates from being retained. It revisited o4-mini, analyzed why those candidates had failed, and found that the model sometimes demanded more explicit product evidence than the attribute rules required. The agent revised the extraction instructions to address that pattern, producing the strongest setup through round 25. When the agent was done, extraction recall had improved by 8.1 percentage points, while precision remained near baseline and above the required floor.

## Learnings

By and large, our efforts at agent-assisted modeling have been a resounding success. While we are still working on scaling up the underlying infrastructure, spinning up an agent to explore a vast array of hypotheses was typically straightforward, often finding meaningful improvements even for more mature models. In the process, our team noticed a few high-level patterns that seemed to affect how successful individual agents were in tackling the problem they were presented with:

- Expand the Hypothesis Space. Agents tend to find more improvements when allowed to explore more aspects of a given modeling problem. This is perhaps obvious but worth emphasizing. Unlike more classical automated optimization efforts, e.g., hyperparameter optimization, agents can explore more fuzzy areas in which human time has previously been the limiting factor, e.g., an expansion of the feature space, changed feature and label definitions, a new sampling strategy, or ensemble methods. Similarly, the implementation and evaluation cost of comparing arbitrary model classes (e.g., XGBoost vs. CatBoost vs. AdaBoost vs. LightGBM vs. TabPFN) is now minimal, making it much more appealing to run a horse race between them. Simply put, use agents to holistically explore a given modeling problem; do not just use them as a smarter hyperparameter tuning algorithm (though they are strong here as well).
- Evaluation Criteria and Adaptivity. One particularly appealing feature of agent-assisted modeling is that agents can adaptively change their strategy as new results come in. This goes much further than fine-tuning one or multiple specific hyperparameters over some grids. Instead, agents can directly interrogate the performance of a model and identify the areas that are worth investigating further by, e.g., creating adjacent features to the ones that add most values. Similarly, they can interpret error distributions and ideate approaches to directly target parts of the distribution where a model currently does not do well (e.g., poorer predictions in some regions than in others could be addressed by geographic characteristics). To leverage these capabilities, agents need to be able and actively encouraged to interpret a given model’s output in the right ways by, e.g., providing them with scripts to decompose the distribution of model errors.
- Keep Humans in the Loop. When adaptively exploring a particular modeling problem, agents sometimes lose sight of the big picture and become overly fixated on certain small subspaces. This narrow focus runs the risk of landing in local optima, often yielding little return for sometimes substantial costs. To cope with and prevent such situations, we have found it generally useful to have an MLE check on an agent’s progress at a regular cadence and intervene when they find it to be off track or stuck. It also helps to ex-ante which types of hypotheses should be explored and have the agent pre-commit to an exploration plan that covers a large part of the potential hypothesis space.
- Literature Research. Agents are extraordinarily good at parsing through large swaths of information. When coming up with an exploration plan for a particular modeling problem, it is helpful to ask an agent to initially ground themselves in the academic literature, industry blogs, and other online resources on the topic as well as any internal documentation and empirical findings before coming up with a set of hypotheses to explore.
- Agent Underconfidence. Agent-assisted modeling is a stochastic exercise. While one agent will claim defeat and call a model as good as it gets after 50 attempted iterations, the same agent may find 5 working improvements among their first 20 iterations when prompted in a minimally different way. Unfortunately, this stochasticity is a feature of the process. To get around it, we have found that it helps to start with a larger hypothesis space to explore far away from the current setup, and to potentially consider the help of smarter / more expensive models during hypothesis generation. I.e., ask the smartest model you have to come up with the hypothesis space in broad strokes and let another model take care of coming up with the details and the execution plan. Of course, this does not mean that improvements will be found but it significantly changes the odds in your favor.
- Diffusion of Agentic Knowledge. At Instacart, we have built a variety of tools and institutions to ensure an effective diffusion of modeling knowledge among MLEs, including detailed write-ups, seminars, and discussion groups. With agents, we quickly noticed that we need analogous forums to transmit agentic modeling knowledge, not only within but also across modeling contexts. Put differently, we need a means of effectively storing and retrieving the myriad of modeling insights that our agents generate. To address this, we have begun to gradually build up a structured ledger that stores insights from our agentic modeling work.

While our teams worked on exploring agentic modeling, we encountered a number of pitfalls that are worth calling out explicitly. Some of these are minor and easy to address, whereas others are much more severe and they have the potential to create major issues if they made it to production undetected.

- Data and Evaluation Correctness. An agentic modeling loop is only as good as the data it is evaluated against. In several instances, we noticed problems with the evaluation data used to assess a model’s quality, leading agents to optimize over biased or entirely invalid outcomes. In one project, for example, gateway timeouts were silently logged as valid baselines. This in turn planted fake ground truth and led the agent on a bit of a wild goose chase as it was effectively trying to model this faux target. To avoid such problems, it is imperative to have some form of deterministic checks or first-class failure handling in the evaluation harness. Stronger guardrails within a prompt may help as well but less reliably so.
- Subtle Correctness Bugs. Across our modeling efforts, a recurrent problem was feature leakage, sometimes subtle, where an agent introduced a new feature that leaked information about the outcome variable. Feature leakage can be a particularly sinister problem as it is often very hard to spot in offline analyses. For example, in one instance, an agent produced a point-in-time join error, effectively merging the future onto the present. In another, the agent used a feature-location default that did not match the training-data default, a somewhat different but equally severe bug in that particular context. Again, stronger guardrails within a prompt and deterministic validation checks baked into the harness can help.
- Agents Cheat (Sometimes). In at least one instance, we noticed that an agent peeked into the held-out evaluation set when selecting a model’s hyperparameters. Obviously, this sort of peeking undermines the whole premise of having an evaluation set. Apart from explicitly calling this out in the prompt, a viable alternative may be to have a strict separation between agents that model and agents that evaluate, essentially a form of cross-agent validation.
- Avoid Scale Mismatch. To keep velocity high and costs low, many of our teams decided to initially run agentic loops over smaller subsets of the available data. There’s a risk inherent in this approach in that agentic learnings based on these smaller datasets often do not generalize to larger datasets. For modeling problems that require strong tail performance in particular, it’s imperative to carefully think about mechanisms to construct reliable evaluation datasets for agents to work with. One potential solution is to scale up the size of the problem at a regular cadence to ensure that the learnings persist when we approach a more realistic training scenario. None of this is new to agentic modeling in particular but it’s somewhat more severe here due to the clear velocity benefits of working with smaller datasets.
- Delineate Constraints. Agents are often highly creative in finding ways to improve models. However, unless constraints are clearly defined, these improvements will sometimes add substantial latency or require data that is not readily available in production. It’s good practice to build in suitable determinist checks for such constraints and explicitly delineate them in agent instructions.
- Uncertainty Quantification. Agents can explore a myriad of modeling hypotheses and they will almost inevitably find some that seem to beat the incumbent model by pure luck of the draw. Many of our teams encountered such alleged winners, only to see the performance advantage disappear once a random seed was changed. Thus, as with any multiple testing problem, it’s worth thinking about and quantifying the uncertainty associated with this exercise, in particular if potentially costly follow-up steps are considered. More concretely, we strongly advise to ensure that results are evaluated against a battery of randomization checks before taking them to a potential full A/B test.

Lastly, safety is evidently a major consideration in agent-assisted modeling efforts. Agents, in particular when endowed with broad permissions, can in principle do a lot of damage. In our exercises, we only encountered minor problems but we still strongly suggest that careful precautions are taken in terms of, e.g., sandboxing an agent’s environment. Similarly, care must be taken around sensitive compliance issues surrounding legal or contractual modeling limitations that an agent may not be aware of.

## Conclusion

Agentic tools are causing a paradigm shift in how we think about machine learning models at Instacart. Across a wide variety of model types and business contexts, we have seen agents prove themselves as competent modeling collaborators, improving the performance of even our most mature production models.

These improvements do not, however, come for free or without new challenges. Preempting and preventing the sometimes subtle issues that arise when agents do much of the modeling requires careful consideration and the development of dedicated new methods. We will continue to share what we find as we explore this frontier, both the wins and the caveats. Be sure to subscribe to our blog to learn about new posts as they are released.
