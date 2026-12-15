---
title: "Airbnb’s Same-Day Bug Fix Pipeline for Prod LLMs"
source: "ByteByteGo (System Design Newsletter)"
source_id: "bytebytego-blog"
category: "system-design"
url: "https://blog.bytebytego.com/p/airbnbs-same-day-bug-fix-pipeline"
author: "ByteByteGo"
published: "2026-11-30"
fetched_at: "2026-12-14T14:33:07+00:00"
tags: []
---

# Airbnb’s Same-Day Bug Fix Pipeline for Prod LLMs

_Original: https://blog.bytebytego.com/p/airbnbs-same-day-bug-fix-pipeline_

![ByteByteGo's avatar](https://substackcdn.com/image/fetch/$s_!U1Ej!,w_36,h_36,c_fill,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc9941c68-e5b7-4b93-be75-df7cc4ffef02_504x540.png)

[ByteByteGo](https://substack.com/@bytebytego399569)

Nov 30, 2026

## [Secure every vibe-coded internal app with Atlas (Sponsored)](https://go.bytebytego.com/workos_123026)

![](https://substackcdn.com/image/fetch/$s_!XwI1!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2bca827e-5439-494d-b6a6-5fb1b9bf87ce_1600x840.png)

Anyone on your team can vibe-code an internal app now. But how is it secured? WorkOS built [Atlas](https://go.bytebytego.com/workos_123026) to solve exactly that: company sign-in and access controls are baked into every app from the first deploy, so you never rebuild auth app by app.

Atlas also covers every connection, API, and integration. Admins approve which tools an app can reach, and builders use them without putting an API key in the app. No key rotation. No permissions to manage across a fleet of apps.

Build your next internal app on Atlas.

[Request early access](https://go.bytebytego.com/workos_123026)

---

Airbnb’s central problem was that improving an LLM took too long because the team couldn’t quickly find out whether a change actually helped or made things worse.

They had to build a new solution that combined a more reliable evaluation process with smaller model updates. They also made changes to test the complete production pipeline for LLM changes.

In this article, we’ll look at how the Airbnb engineering team built such a solution. Here’s what we’ll cover:

- Why measuring an LLM’s quality is difficult
- Where does uncertainty come from
- Making repeated evaluations
- What stable evaluation makes possible
- How to fix a narrow problem with a small model update
- How to secure the small patches

*Disclaimer: This post is based on publicly shared details from various sources. References at the end. Please comment if you notice any inaccuracies.*

![](https://substackcdn.com/image/fetch/$s_!-R-1!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F73768d16-6632-4907-90a9-a2495e9711de_2944x2596.png)

## Why Measuring an LLM’s Quality is Difficult

Whenever you change a production system, you need evidence that the new version works better.

![](https://substackcdn.com/image/fetch/$s_!lzLf!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F26be5be7-c0e0-4d49-ad49-529aa01cbcf2_3612x1806.png)

With an LLM, you might change its training, introduce a different model, or adjust how inputs are processed. However, before you release that change, you need to find out whether it improves the intended behavior and whether it damages anything that previously worked.

This checking process is called evaluation. We run the system on a collection of test inputs and assess the answers it produces. Each individual test case is often called a sample, while the version of the system being tested is called a candidate.

Assessing an answer requires some definition of a good result. One approach uses a reference answer, which represents an expected or acceptable response. Another uses an LLM judge, meaning a model that examines an answer and scores it according to specified criteria. A judge can also use a reference answer as part of its assessment.

These approaches introduce a complication: the evaluation process can itself produce changing results.

For example, an ordinary accuracy calculation returns the same number when we give it the same predictions and correct labels. However, an LLM judge might assign different scores to an identical answer across repeated runs. If we also use an LLM to generate reference answers, those references may change whenever we regenerate them.

Consequently, a higher evaluation score can have several explanations. The candidate may have improved, the judge may have scored it differently, or the reference answers may have changed.

Airbnb needed to separate changes in the system’s behavior from changes introduced by the measurement process. Otherwise, engineers could spend time investigating improvements or regressions that were largely artifacts of evaluation.

## Where Does Uncertainty Come From

There are two kinds of uncertainty, and we need to separate them to understand them properly. Their technical names are aleatoric uncertainty and epistemic uncertainty, but we can get to know the difference better by using some examples.

Aleatoric uncertainty comes from ambiguity in the task or input. Imagine you are asking an LLM for a suitable place to stay without specifying whether you value quiet surroundings, proximity to attractions, or a low price. Several recommendations could be reasonable because the request doesn’t specify a clearly preferred answer.

A more capable judge cannot recover a preference that was never provided. We would need additional information or an evaluation approach that accepts multiple reasonable outcomes.

Epistemic uncertainty comes from limitations in the model or judge’s knowledge and capabilities. Here, an answer may be verifiably right or wrong, but the judge lacks the information or expertise needed to assess it reliably. Improving the judge or giving it better evidence can help address this kind of uncertainty.

Both can occur in the same example. A request might leave user preferences unspecified while the judge also lacks the domain knowledge needed to verify the response.

This is quite important because the appropriate fixes for the two scenarios are different. If you treat every disagreement as a judge failure, it can lead you to improve the evaluator endlessly when the task itself remains ambiguous. Treating every disagreement as unavoidable ambiguity can hide weaknesses in the judge model.

Airbnb also observed substantial variation in its evaluation process. Roughly three-quarters of its generated reference answers differed across labeling runs on identical inputs, and the same judge’s scores varied by around 1% across runs on the same dataset. The improvements the team was trying to detect were often only 1 to 3%.

Different reference strings don’t automatically mean incorrect references. Two answers can express the same idea differently. Nevertheless, changing the reference introduces another moving part into the comparison.

Before interpreting small score changes, Airbnb needed a measurement process that could hold these moving parts steady.

## Making Repeated Evaluations Consistent With Caching

One possible response to an inconsistent judge is to ask it the same question repeatedly and combine its judgments. This can help find out unstable examples. If the scores remain close together, the judge is relatively consistent on that example. If they vary widely, the example deserves closer investigation.

![](https://substackcdn.com/image/fetch/$s_!aC6v!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fcb8589a6-4ef0-4636-8de6-6c071175b429_3488x2004.png)

However, repetition can be costly when you multiply it across many samples, candidate systems, and judges. It also has another limitation. If you repeatedly ask a judge, you can reveal its most common opinion without establishing that the opinion is correct.

Airbnb found an opportunity to avoid much of this repeated work. More than half of the model outputs across candidates were identical strings. Many experimental changes affected only a subset of the test inputs.

If two candidates produced exactly the same answer for the same sample, evaluating that answer again created unnecessary work and another opportunity for the judge to disagree with itself.

Therefore, the team introduced per-sample caching. A cache stores a previously computed result so that later requests can reuse it when the relevant inputs match.

Airbnb cached two things:

- **Reference answers:** These were identified by the sample and the configuration used to generate the reference. Repeated evaluations could reuse the same reference.
- **Judge scores:** These were identified by the sample, the model’s output, the judge configuration, and the metric being evaluated. An identical evaluation request could reuse its existing score.

The configuration is part of the cache identity because it affects what the result means.

Changing the judge or the scoring metric creates a different evaluation request, so an old score should not automatically be reused. Similarly, an answer that merely resembles an earlier answer is not necessarily a match.

## What Stable Evaluation Makes Possible

Caching improves both the efficiency of evaluation and the usefulness of its results.

First, it makes repeated measurements reproducible. When the relevant inputs and configurations are unchanged, the framework returns the same stored result. The evaluation no longer changes simply because it asked the same judge to assess the same answer again.

This doesn’t make the underlying LLM deterministic or guarantee that the stored judgment is correct. A mistaken judgment can also be cached. What caching provides is a stable measurement that engineers can inspect and compare.

Second, it avoids repeating completed work. When a candidate changes only some answers, existing evaluations remain reusable wherever the inputs match. Engineers can concentrate new evaluation work on the differences between candidates. This also makes partial progress durable. Previously completed evaluations remain available in the cache, allowing the restarted job to reuse them.

Third, stable results make controlled investigation easier. Engineers can intentionally change the judge, revise the metric, or examine different groups of test inputs while holding other parts of the experiment steady.

Airbnb engineering team emphasizes that a higher overall average is insufficient evidence by itself. The team also wants to understand where the systems differ and whether those differences remain meaningful under reasonable changes to the evaluation.

For example, a candidate might appear better with one judge but worse with another. Alternatively, an overall improvement might hide worse performance in a particular language group. These patterns have to be investigated before a decision to release is made.

Statistical significance testing can contribute evidence, but Airbnb treats it as one part of the assessment. A result that passes a statistical test yet reverses when the judge changes is a fragile basis for deployment.

Therefore, the cache supports a broader goal. Making experiments repeatable enough that engineers can investigate the reasons behind a score.

## How To Fix a Narrow Problem With A Small Model Update

Once evaluation became faster and more dependable, another bottleneck became more visible. It was the time needed to make a model correction.

To understand Airbnb’s approach, we need a little background on adapters.

A model’s learned behavior is encoded in numerical parameters, often called weights. Updating a large number of weights needs a lot of training work and can affect behavior beyond the specific problem we intend to fix.

A LoRA adapter adds a small set of trainable parameters while keeping the base model’s weights fixed. This lets the model acquire specialized behavior without retraining all of its original parameters.

LoRA has a setting called rank, which controls the size and capacity of its learned update. A higher rank generally provides more capacity but also increases training and storage requirements. Rank is a configuration value, not a direct measure of model quality.

Training a relatively large adapter on an 8-billion-parameter base model is a process that can take days. Repeating that process for every narrowly defined bug would slow iteration considerably. It could also disturb behavior that was already working fine.

Airbnb introduced what it calls a micro adapter. You can think of it as a small LoRA patch added on top of an existing shared adapter without changing that shared adapter’s weights.

![](https://substackcdn.com/image/fetch/$s_!kCDp!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F87185c5c-c1e5-461f-9057-c015fdb2bc31_3830x2294.png)

Each patch targets one specific issue. In Airbnb’s setting, a micro adapter could train in under an hour on one GPU. This creates a workflow similar to a software hotfix. Developers can identify a particular failure, train a limited correction, evaluate its effects, and prepare it for release.

The narrow scope reduces the amount of work that’s needed, but it doesn’t eliminate the possibility of unintended effects. That is why the next part of the process is essential.

## How to Keep Small Patches Safe

A patch that fixes its target example can still make other examples worse. In software and model development, this is called a regression.

Airbnb validates micro adapters through two gates. The patch must show no regression on domains reviewed by experts, and outputs with high uncertainty must be flagged for human review.

Then, the team makes use of canary deployment, which introduces the change to a limited portion of production traffic before expanding it. Automatic rollback provides a way to withdraw the change if problems appear.

Fast evaluation makes this process practical. Training a patch in an hour provides limited benefit if validating it requires another day or several days. The reusable evaluation infrastructure gives the team time to perform these checks within the same-day correction loop.

There is also a longer-term problem.

Multiple patches can interact. For example, two patches may affect overlapping inputs or related behaviors. Each might work acceptably when tested alone, while their combined effect causes interference.

Airbnb manages that accumulation through three lifecycle rules.

- Combine patches that activate on overlapping inputs. This is learned fusion, and it is a way to handle interactions that arise when patches are simply stacked together.
- Retrain when corrections accumulate. When many patches build up within a category, their improvements should be incorporated into a clean retraining process. The patch stack should not grow indefinitely.
- Unload unused patches. Patches that haven’t been triggered within a defined period are removed automatically. Every loaded patch creates an obligation to revalidate it when upstream components change.

These rules give micro adapters a defined role. They provide a fast path for targeted corrections, while broader retraining remains part of maintaining the model over time.

## Why Testing Every Component Still Misses Failures

Even a well-evaluated model can behave poorly inside a production system.

An incoming request usually passes through several components before the user receives a response. In Airbnb’s example, these include language detection, preprocessing, the modeling layer, and the serving path.

Each component may pass its own tests while the complete pipeline is still failing. This is where you need to pay attention to the seams. These are the places where components connect and depend on one another.

![](https://substackcdn.com/image/fetch/$s_!n_0r!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5fb378b4-edb8-44ca-9171-ac7bd72a9222_4798x1660.png)

Let’s consider the examples Airbnb provides.

A language detector might misclassify an input containing a mixture of languages. That decision can affect the processing that follows, even if the model performs well on correctly prepared inputs.

A preprocessing step might truncate a field containing information the model needs. A model evaluation that supplies the complete field would never expose this failure.

Requests can also experience latency spikes because of interactions involving cache warmth. A component may behave differently when the data it needs is already cached compared with when that cache must first be populated.

These failures emerge from the combined execution path. Testing components independently does not reproduce all the conditions under which they interact.

Therefore, Airbnb runs representative inputs through the entire production path and measures both answer quality and tail latency. Tail latency concerns the slower end of the response-time distribution, where a subset of requests can experience significant delays even when typical requests are fast.

The team uses the same evaluation foundation for these complete-path checks. This allows it to assess the combined configuration using a familiar, reproducible scoring process.

Reproducible scoring does not make execution time fixed. Latency still needs to be measured while exercising the running pipeline under relevant conditions.

## Choosing a Test Set

Testing the complete pipeline brings a key question. Which inputs should the team use?

An enormous test set may take too long to run for every release candidate. A small set selected carelessly may miss the failures that matter.

Airbnb handles this by combining coverage of common traffic with attention to less common, vulnerable cases.

The team samples across high-volume traffic segments so that the test set reflects important everyday usage. It also deliberately includes the long tail: less common locales, input modalities, and patterns where individual component tests provide weaker coverage.

This difference matters because an ordinary traffic sample can contain very few examples from a rare segment. If that segment is especially prone to integration failures, its low frequency does not make it unimportant.

The Airbnb engineering team also includes cases from previous incidents. These are regression tests built from failures the system has already demonstrated. Keeping them in the release evaluation helps detect whether a later change brings back an old problem.

The resulting set is intended to remain small enough to run efficiently on every release candidate while covering the interactions most likely to cause trouble.

This is where four layers connect.

Understanding uncertainty helps engineers interpret evaluation results. Caching makes those results reusable and comparisons repeatable. This foundation makes it easy to validate targeted model corrections quickly. The same infrastructure supports checks of the complete production pipeline.

**References:**

- [From weeks to a day: how we made LLM evaluation fast enough to iterate on](https://medium.com/airbnb-engineering/from-weeks-to-a-day-how-we-made-llm-evaluation-fast-enough-to-iterate-on-14e2d35198b4)
