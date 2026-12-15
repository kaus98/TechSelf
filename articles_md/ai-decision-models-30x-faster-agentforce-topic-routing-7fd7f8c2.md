---
title: "AI Decision Models: 30x Faster Agentforce Topic Routing"
source: "Salesforce Engineering Blog"
source_id: "salesforce-engineering-blog"
category: "company"
url: "https://engineering.salesforce.com/engineering-ai-decision-models-how-salesforce-slashed-agentforce-routing-latency-by-more-than-30x/"
author: "Sitaram Asur"
published: "2026-12-07"
fetched_at: "2026-12-15T05:13:29+00:00"
tags: []
---

# AI Decision Models: 30x Faster Agentforce Topic Routing

_Original: https://engineering.salesforce.com/engineering-ai-decision-models-how-salesforce-slashed-agentforce-routing-latency-by-more-than-30x/_

*By Sitaram Asur, James Zhu, Shiva Kumar Pentyala, and Hemant Pugaliya**.*  
  
Imagine being tasked with compressing a 1.5-second AI decision into less than 50 milliseconds. You cannot sacrifice the model’s ability to interpret complex enterprise instructions or limit it to classification categories encountered during training. To meet these requirements, you need more than a faster large language model (LLM). You need to rethink how AI models make decisions.

At Salesforce, we tackled this challenge by developing **Koa Decisions**, an in-house AI decision model that builds upon our patented [HyperClassifier](https://engineering.salesforce.com/solving-real-time-ai-classification-for-agentforce-how-single-token-prediction-delivers-30x-faster-agent-responses/) technology. By redesigning how models represent and execute decisions, we reduced Agentforce’s topic-routing latency by more than 30x.

Our work challenges a fundamental assumption behind enterprise AI architecture: Does every intelligent decision require a general-purpose generative model? In this Masterclass, we will explore how we engineered Koa Decisions, validated its performance in [Agentforce](https://engineering.salesforce.com/ai-agents-need-memory-building-persistent-memory-for-agentforce/), and how you can apply this low-latency decision model to your workflows.

##### **Why Enterprise AI Agents Need Specialized Decision Models**

You are architecting an enterprise AI agent that must interpret complex natural language instructions, recognize unfamiliar classification categories, and return decisions in milliseconds. How do you achieve the speed of a classifier without sacrificing the language understanding and flexibility of an LLM?

Generative LLMs offer sophisticated language understanding but introduce sequential decoding overhead. Traditional encoder classifiers offer speed but can struggle with nuanced enterprise instructions. Neither approach necessarily satisfies all three requirements: intelligence, flexibility, and latency.

Consider topic routing in [Agentforce](https://engineering.salesforce.com/how-agentforce-converts-llm-responses-into-structured-ui-for-ai-agents-across-4m-sessions/). When a customer submits a query requiring classification, the model must understand the request and select the appropriate topic. Generating an explanation introduces additional processing without contributing to the decision.

This architectural gap motivated us to develop Koa Decisions, building upon HyperClassifier and applying specialized training techniques to Google’s open-weight Gemma model.

Our objective was to bring System 1 thinking (fast, direct decision-making) to the critical path of enterprise AI applications. We wanted to retain the language understanding of a decoder-based LLM while making its output behave like a fast, predictable software primitive.

When selecting models for your [enterprise AI architecture](https://engineering.salesforce.com/inside-unified-planner-the-ai-brain-behind-agentforce/), examine what each workload actually requires. Separate tasks that require reasoning or content generation from those that require discrete decisions. For the latter, evaluate whether a specialized decision model can deliver the required intelligence more efficiently.

##### **AI Decision Model Architecture: Reducing Inference Latency with Single-Token Prediction**

Achieving (50-150)-millisecond inference requires overcoming a fundamental architectural constraint: conventional LLMs perform sequential decoding operations for every output token. Even constraining an LLM to generate structured JSON does not eliminate this bottleneck.

Rather than optimizing autoregressive decoding itself, reconsider how your model represents a decision. When engineering Koa Decisions, we reformulated classification as an atomic prediction, eliminating the need to generate a candidate’s name.

![](https://engineering.salesforce.com/wp-content/uploads/2026/12/image-7fa96a86.jpeg?w=1024)

Consider an illustrative customer support application that routes incoming requests across three categories. Describe each candidate in natural language and assign it a reserved control token:

- Account Access ([o1]): Requests related to account management and access.
- Billing Issue ([o2]): Requests to resolve billing and payment issues.
- Shipping Problems ([o3]): Address issues related to shipping and delivery.

For an incoming request such as “I was charged twice for my subscription this month” the model only needs to predict a single token [o2]. The application then maps that token to the corresponding routing decision.

Regardless of how many tokens would normally be required to express the selected category, this architecture requires exactly one output prediction step: O(1) with respect to output sequence length. We also leverage key-value (KV) caching to avoid repeatedly processing stable instructions, further reducing inference overhead in [Agentforce](https://engineering.salesforce.com/how-agentforce-achieves-100-deterministic-rendering-for-ai-agent-ux/).

Note that, although atomic predictions eliminate multi-token decoding, input prefill still depends on prompt length. The constant-time property applies specifically to the number of output prediction steps, not the entire inference process.

##### **Fine-Tuning AI Decision Models for Zero-Shot Classification**

Eliminating multi-token decoding addresses the latency challenge but introduces a training problem: your model must select the correct control token even when the associated classification category is unfamiliar. Memorizing fixed label-to-token mappings would undermine that flexibility.

We implemented four techniques to address this challenge:

- Reserve atomic control tokens: Associate special tokens with candidate descriptions expressed in natural language. Our framework reserves up to 500 control tokens.
- Supervise only the final output position: During supervised fine-tuning, focus supervision on the single position representing the correct decision.
- Randomize label-to-token mappings: Vary the association between classification labels and control tokens during training.
- Constrain the output space: Perform a restricted argmax over valid control tokens during inference. The resulting distribution can also expose candidate probabilities.

Returning to our customer support example, assign billing to [o1] in one training example and [o3] in another. Randomizing these mappings encourages the model to interpret candidate descriptions rather than memorize token associations.

This approach supports zero-shot classification. At inference, you could introduce previously unseen categories, such as account access or password recovery, and evaluate whether the model correctly interprets their descriptions without task-specific retraining.

Although [Agentforce](https://engineering.salesforce.com/how-agentforce-prevents-language-drift-in-600k-daily-multilingual-ai-workflows/) topic routing demonstrates the production value of this architecture, the training methodology is model-agnostic. As detailed in our Koa Decision research paper, we have applied this approach to open-weight models from the Gemma, Mistral, and GPT-OSS families.

##### **Deploying AI Decision Models for Agent Routing and Voice AI Optimization**

Developing a fast, flexible classifier introduces another architectural challenge: determining which operations warrant specialized inference and which should remain with general-purpose LLMs.

Every routing decision along an AI agent’s critical path adds inference latency to the customer interaction. In voice applications, the stakes extend beyond speed: responding prematurely risks acting on incomplete information, while waiting unnecessarily disrupts the conversation.

Two use cases illustrate how we apply and evaluate our technology across enterprise AI workloads:

**AI agent topic routing:** In Agentforce, whenever a customer query requires topic classification, the system must identify the appropriate topic before its associated instructions take over. Replacing the general-purpose GPT model responsible for classification with our specialized decision model reduced latency from approximately 1.5 seconds to under 50 milliseconds.

**[Semantic endpointing](https://engineering.salesforce.com/how-ai-driven-testing-enabled-sub-second-latency-for-agentforce-voice/):** When a customer pauses while speaking, an AI agent must determine whether they’ve finished communicating their request or simply paused mid-thought. Benchmarking our model against GPT models demonstrated significant improvements in decision quality.

Both workloads illustrate the value of separating discrete decisions from generative operations. In our customer support example, you could specialize routing while retaining a generative LLM to compose customer responses.

To optimize AI agent performance, prioritize individual decisions along the critical path rather than attempting to replace entire generative AI systems. Consider how frequently those decisions occur and the consequences of getting them wrong.

##### **Benchmarking AI Decision Model Accuracy and Inference Latency**

Reducing decision latency by more than 30x offers little engineering value if the resulting architecture introduces unacceptable classification regressions. Compounding that challenge is the need to accommodate diverse enterprise scenarios without relying on customer data for fine-tuning.

Using Agentforce topic routing as an example, our evaluation methodology involves four steps:

- Identify representative workloads: Examine the classification and routing scenarios customers encounter.
- Establish a production baseline: Evaluate existing production prompts and classification results.
- Compare model performance: Run identical prompts through the decision model, measuring latency and identifying classification improvements or regressions.
- Construct simulated evaluation datasets: For emerging use cases, generate datasets representative of anticipated decisions.

While we leverage production traffic for evaluation, we do not use customer data to fine-tune our models. Instead, we generate [synthetic datasets](https://engineering.salesforce.com/building-predictive-ai-models-when-synthetic-data-is-all-you-have/) representative of customer use cases.

Our sub-50-millisecond Agentforce result represents a specific production topic-routing workload. In a separate intent-routing benchmark documented in our research paper, our approach achieved 85.5% accuracy with an inference latency of approximately half a second and up to 7.5x faster median inference than the frontier LLMs evaluated under identical serving conditions. These benchmarks represent distinct evaluation contexts.

##### **How to Apply AI Decision Models to Enterprise Workflows**

Developing a specialized decision model is one challenge. Identifying where it can deliver the greatest engineering value is another, particularly when enterprise AI architectures already rely on general-purpose LLMs for a wide range of operations.

Beyond our work optimizing [Agentforce](https://engineering.salesforce.com/how-agentforce-enhanced-chat-built-an-agent-first-chat-experience-while-ensuring-easy-migration-for-3000-customers/) topic routing, we have identified approximately 10 to 20 potential applications for Koa Decisions across Salesforce, including classification, policy checks, and safety checks.

When evaluating AI decision model use cases within your enterprise workflows, consider five opportunities where Koa Decisions and specialized decision-making could deliver engineering value:

- Classification: Identify workloads where LLMs select from predefined or dynamically supplied categories rather than generate content.
- [Agent and model routing](https://engineering.salesforce.com/building-enterprise-ai-agents-that-are-both-autonomous-and-reliable/): Examine how your AI agents determine which AI models or topics or workflows should handle incoming requests.
- Policy enforcement: Identify operations that require decisions about whether an action satisfies established policies.
- Safety checks: Explore where specialized models could evaluate whether inputs or actions meet safety requirements.
- Voice AI: Consider how decision models could determine when a speaker has finished communicating a request or identify a particular action or escalation we need to perform based on signals captured during the call.

To prioritize these opportunities, examine how frequently each decision occurs, whether it sits along your application’s critical path, how much inference latency it introduces, and the consequences of an incorrect prediction.

You can also explore the interactive Koa Decisions demo described in our Salesforce News article. Experiment with classification scenarios relevant to your own workflows and consider where specialized decision-making could complement your existing generative AI architecture.

Start by examining where your applications currently rely on general-purpose LLMs to make discrete decisions. Those workloads provide a starting point for exploring how Koa Decisions and specialized decision models could improve your architecture.

The next frontier in enterprise AI architecture is not simply building more powerful models: it is knowing which kind of intelligence each task actually requires.

##### **Learn more**

- Stay connected — join our Talent Community!
- Check out our Technology and Product teams to learn how you can get involved.
