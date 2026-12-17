---
title: "Decision models in ADK"
source: "Google Cloud Developers & Practitioners Blog"
source_id: "google-cloud-architecture"
category: "company"
url: "https://cloud.google.com/blog/topics/developers-practitioners/decision-models-in-adk"
author: "Yuhan Gao"
published: "2026-12-10"
fetched_at: "2026-12-14T14:27:26+00:00"
tags: []
---

# Decision models in ADK

_Original: https://cloud.google.com/blog/topics/developers-practitioners/decision-models-in-adk_

![](https://storage.googleapis.com/gweb-cloudblog-publish/images/decision-models-in-adk-hero.max-2500x2500.jpg)

The new classifier API in Agent Development Kit (ADK) offers specialized decision models to help you make fast, low-cost agent decisions without full LLM calls. In this post, we'll show you the model-agnostic API, two real-world code samples, and our benchmark results so that you can try a decision model in your own workflow.

Agents make many small decisions, like which sub-agent should take a ticket, whether a tool call is safe to run, and whether a request needs a bigger model. Most agents handle these decisions by prompting an LLM and parsing the reply. This approach works, but every decision costs a full model call, and you get back a string that you then have to validate.

A new class of model is built for exactly these decisions: instead of generating text, a **decision model scores a fixed set of answers** in a single forward pass and returns a calibrated probability for each one. Google launched the [Gemini Decisions API with Gemini Decision 1](https://blog.google/innovation-and-ai/technology/developers-tools/gemini-decisions-api/), and several other decision models are available, such as [OpenAI's Decisions API](https://developers.openai.com/api/docs/guides/decisions) and [TypeSafe AI's Jev](https://typesafe.ai/blog/introducing-system-one-models-and-jev). They typically answer in a couple hundred milliseconds, a fraction of the time and cost of an LLM turn.

We've added the classifier API to ADK so your agent can use any of them. The classifier takes an input and a set of typed questions, and it returns a probability for every possible answer. The API is model-agnostic: the same code runs on Gemini Decision 1, GPT-6 Luna, Jev, or on an LLM like Gemini 4 Hydrogen while you prototype. Read on to learn more about the API, where we found it to be useful, and how decision models compare with LLM-based classification in our tests.

## Three question types

Every classifier answers the same three kinds of question:

| **Question** | **Asks** | **Answer** |
|---|---|---|
| `Choice` | Which label should be applied? | The chosen label, plus a probability for each label. |
| `Binary` | Is this statement true? | The probability that it's true. |
| `Score` | Where does this input fall on a rubric? | The expected level, plus a probability for each level. |

You can ask several questions about the same input in one call:

```python
from google.adk.labs.classifiers import Binary, Choice, GeminiDecisionsClassifier

classifier = GeminiDecisionsClassifier()

response = await classifier.classify(
    input="Our API has returned 500s for 20 minutes and orders are failing.",
    questions={
        "team": Choice(
            instructions="Which team should handle this ticket?",
            criteria={
                "billing": "Invoices, refunds, or subscription charges",
                "technical": "Bugs, errors, outages, or API problems",
                "general": "Product questions and anything else",
            },
        ),
        "urgent": Binary(
            instructions="Does this block the customer's production use?",
        ),
    },
)

response.answers["team"].choice          # "technical"
response.answers["team"].probabilities   # {"technical": 0.97, "billing": 0.02, ...}
response.answers["urgent"].probability   # 0.96
```

You always get back one of your own labels, along with a probability that you can check against a threshold. You can swap the model in one line: the `OpenAIDecisionsClassifier()`, `TypesafeClassifier()`, or `LlmClassifier(model="gemini-4-hydrogen")` instances all return the same answer types.

## Route a workflow with the `ClassifierNode` class

In ADK workflows, a node can choose which edge runs next. The `ClassifierNode` class makes that choice with a classifier: it asks one `Choice` or `Binary` question about its input and routes on the answer. Because you pass the classifier in, the same workflow runs on whichever decision model you configure.

```python
from google.adk import Workflow
from google.adk.labs.classifiers import Binary, Choice, ClassifierNode, GeminiDecisionsClassifier

classifier = GeminiDecisionsClassifier()

triage = ClassifierNode(
    name="triage",
    classifier=classifier,
    question=Choice(
        instructions="Which team should handle this support ticket?",
        criteria={
            "billing": "Invoices, refunds, or subscription charges",
            "technical": "Bugs, errors, outages, or API problems",
            "general": "Product questions and anything else",
        },
    ),
)

is_urgent = ClassifierNode(
    name="is_urgent",
    classifier=classifier,
    question=Binary(
        instructions="Is this an outage, or does it block production use?"
    ),
    threshold=0.7,
    answer_key="urgency_answer",  # saves the full answer in session state
)

root_agent = Workflow(
    name="support",
    edges=[
        ("START", triage),
        (triage, {
            "billing": billing_agent,
            "technical": is_urgent,
            "general": faq_agent,
        }),
        (is_urgent, {True: page_oncall, False: eng_queue}),
    ],
)
```

This approach is safer than routing with an LLM agent for a few reasons:

- **The route is always a label**. A `Choice` question can return only one of its `criteria` keys, so the workflow never receives a route that it has no edge for.
- **ADK checks the graph when you build it**. If a label doesn't have an outgoing edge, or if an edge names a label that the node never emits, then ADK raises an error before anything runs.
- **You control the threshold**. A `Binary` node routes to the `True` edge only when the probability is at or above the `threshold` parameter, so you decide how sure it must be before it pages someone.

The full example is in the [`contributing/samples/workflows/classifier_node`](https://github.com/google/adk-python/tree/main/contributing/samples/workflows/classifier_node) directory.

## Gate risky tool calls

ADK can ask the user to confirm a tool call with the `require_confirmation` parameter, but when you set that parameter to the `True` value, ADK asks on every call. The same `run_sql` tool can run a harmless `SELECT` statement or a `DELETE` statement that removes every customer.

Instead of the `True` value, you can pass a function that decides from the call's arguments, and a classifier can be that function:

```python
from google.adk import Agent
from google.adk.labs.classifiers import Binary, GeminiDecisionsClassifier 
from google.adk.tools import FunctionTool

classifier = GeminiDecisionsClassifier()

changes_data = Binary(
    instructions="Would this SQL statement delete or change data?"
)

async def needs_confirmation(query: str) -> bool:
    try:
        response = await classifier.classify(
            input=query, questions={"changes_data": changes_data}
        )
        return response.answers["changes_data"].probability >= 0.5
    except Exception:
        return True  # fail closed: an outage asks the user

root_agent = Agent(
    name="customer_db_assistant",
    tools=[
        FunctionTool(run_sql, require_confirmation=needs_confirmation),
        send_email,
    ],
)
```

Now "Which customers are on the pro plan?" runs immediately, while "Delete every customer on the free plan" waits for the user to approve it. If the classifier is down, then the call also waits for approval, so an outage can't let a dangerous call through. Because the check runs on every call to the tool, it has to be fast. Decision models are built for this use case: they answer in a single forward pass instead of generating a reply.

To gate every tool on an agent with one check, or to block risky calls instead of asking, see the sample in the [`contributing/samples/hitl/classifier_tool_gate`](https://github.com/google/adk-python/tree/main/contributing/samples/hitl/classifier_tool_gate) directory.

## Choose a classifier

ADK ships four classifiers. They share one interface, so you can switch between them by changing one line.

- **GeminiDecisionsClassifier** calls the [Gemini Decisions API](https://aistudio.google.com/docs/decisions-api) with Gemini Decision 1. It evaluates every question in one forward pass and bills no output tokens, and the input can be text, images, audio, video, or PDFs. It needs a Gemini API key from Google AI Studio and no extra package.
- **OpenAIDecisionsClassifier** calls the [OpenAI Decisions API](https://developers.openai.com/api/docs/guides/decisions) with GPT-6 Luna. Install ADK with the `openai` extra and set the `OPENAI_API_KEY` environment variable.
- **TypesafeClassifier** calls Jev, a System One model from TypeSafe AI. Jev is in early access. You can request an API key at [typesafe.ai](https://typesafe.ai/).
- **LlmClassifier** works with any model that ADK supports. It asks the model for a probability for every option by using structured output that's constrained to your labels. It's the one to start with when you already have a model configured and you don't want another API key yet.

To plug in other decision models, you can implement the `BaseClassifier` class, the same way that model providers implement the `BaseLlm` class.

## How a decision model compares with an LLM

On 265 hand-labeled cases from the preceding uses, we compared Gemini Decision 1 with three LLMs that were used through the `LlmClassifier` class.

|  | **Accuracy (average across tasks)** | **Median latency (ms)** | **Tokens per call** | **Cost per 1k calls** |
|---|---|---|---|---|
| Gemini Decision 1 | 99.4% | 205 | 267 | $0.027 |
| Gemini 4 Hydrogen | 100% | 2,838 | 836 | $2.86 |
| Gemini 4 Carbon (default thinking) | 99.6% | 7,239 | 662 | $4.19 |
| Gemini 3.8 Flash (default thinking) | 100% | 2,813 | 569 | $0.86 |

Accuracy was similar across all four models, but the decision model was 14–35x faster, at a median of 205 ms per decision. Use a decision model for decisions that run on every step, like routing a workflow or gating each tool call, and keep the `LlmClassifier` class for prototyping or for decisions that need a long free-form rationale.

## Try it

The classifier API is in the `google.adk.labs.classifiers` module in ADK Python v2.16.0. It's in labs because decision models are new and changing quickly.

- [Install ADK](https://adk.dev/get-started/): run the `pip install google-adk` command.
- Get an API key: [Google AI Studio](https://aistudio.google.com/api-keys) for Gemini Decision 1.
- See the guides for the [`ClassifierNode`](https://github.com/google/adk-python/blob/main/docs/guides/labs/classifiers/classifier_node/index.md), [`GeminiDecisionsClassifier`](https://github.com/google/adk-python/blob/main/docs/guides/labs/classifiers/gemini_decisions_classifier/index.md), [`OpenAIDecisionsClassifier`](https://github.com/google/adk-python/blob/main/docs/guides/integrations/openai/openai_decisions_classifier/index.md), [`TypesafeClassifier`](https://github.com/google/adk-python/blob/main/docs/guides/integrations/typesafe/typesafe_classifier/index.md), and [`LlmClassifier`](https://github.com/google/adk-python/blob/main/docs/guides/labs/classifiers/llm_classifier/index.md) classes.
- Run the [`classifier_node`](https://github.com/google/adk-python/tree/main/contributing/samples/workflows/classifier_node) and [`classifier_tool_gate`](https://github.com/google/adk-python/tree/main/contributing/samples/hitl/classifier_tool_gate) samples.

Add a `ClassifierNode` instance to one of your workflows, see how much faster your routing gets, and tell us how it went: open an [issue](https://github.com/google/adk-python/issues) or [discussion](https://github.com/google/adk-python/discussions) in the [`google/adk-python`](https://github.com/google/adk-python) repository, or build an adapter for another decision model and send a pull request!

Posted in
