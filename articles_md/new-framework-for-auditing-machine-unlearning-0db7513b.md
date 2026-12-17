---
title: "New framework for auditing machine unlearning"
source: "Google Research Blog"
source_id: "google-research-blog"
category: "company"
url: "https://research.google/blog/new-framework-for-auditing-machine-unlearning/"
author: ""
published: "2026-06-10"
fetched_at: "2026-12-16T20:35:53+00:00"
tags: []
---

# New framework for auditing machine unlearning

_Original: https://research.google/blog/new-framework-for-auditing-machine-unlearning/_

play silent looping video pause silent looping video

unmute video mute video

June 10, 2026

Mónica Ribero, Research Scientist, Google Research

We introduce a method designed to confidently determine whether there is statistically significant evidence that two sets of data observations come from entirely different underlying distributions.

## Quick links

- Paper

[Machine unlearning](https://blog.bluedot.org/p/what-is-machine-unlearning-and-why-is-it-useful?utm_source=google&utm_medium=pmax&utm_campaign=FoAI_&utm_term=&utm_content=&gad_source=1&gad_campaignid=22554833691&gbraid=0AAAAA_kXnYMbcfHY6n_122eOSgMgJ8Srz&gclid=CjwKCAiAzZ_NBhAEEiwAMtqKyzqcP658gcW-LVhkrI9dNSUngywj-IBJW7CAErduYTAMG2rKSYq5BhoCowcQAvD_BwE) allows AI systems to "forget" specific parts of their training data without the massive cost of retraining a model from scratch. This is essential for regulatory compliance (like [GDPR’s "Right to be Forgotten"](https://gdpr.eu/right-to-be-forgotten/)), AI safety, and model quality.

As models process increasingly massive and highly sensitive datasets, verifying machine unlearning has moved from theoretical ideal to a strict requirement, where developers must now mathematically prove privacy. However, because auditors often don’t have access to the model's internal workings or original training data, they must verify the system strictly by querying it and analyzing the output samples.

One method data scientists and researchers rely on for verification is [two-sample testing](https://en.wikipedia.org/wiki/Two-sample_hypothesis_testing), a statistical method that determines if two sets of data observations come from entirely different underlying distributions. For example, to verify unlearning, auditors might compare outputs from a model that never saw a specific record against a model that supposedly "forgot" it. If the outputs are statistically different within a defined threshold, the unlearning failed.

As models grow in size and complexity, two-sample testing and other statistical tools used for machine unlearning auditing become challenging to implement and they lose statistical power. To identify a real violation from random noise inherent in large-scale models, and with enough statistical significance, an auditor needs to extract a large number of samples. This makes real-world testing completely computationally very expensive..

To address this growing challenge, we introduce [Regularized f-Divergence Kernel Tests](https://arxiv.org/pdf/2601.19755), presented at [AISTATS 2026](https://virtual.aistats.org/), a new framework designed to make auditing ML models much more sensitive, flexible, and accurate. We theoretically prove that our tests naturally control for false positives for any sample size, and that the risk of false negatives reliably converges to zero as the number of available data samples increases.

## The challenge: Why standard tools fall short

Evaluating model safety often requires measuring the distance, or divergence, between two complex data sets. Different applications naturally require different notions of “distance”. While popular standard tools like [maximum mean discrepancy](https://www.onurtunali.com/ml/2019/03/08/maximum-mean-discrepancy-in-machine-learning.html) (MMD) excel at detecting broad, global shifts across data (such as a model systematically generating brighter images than its counterpart), they often lack the necessary specificity to capture complex anomalies. For instance, if the addition of a specific person's data causes a model to generate a highly specific outlier output only when prompted in a very exact way — while having an equal distribution on all other samples — traditional MMD tests might completely overlook this local shift.

Also, most existing testing frameworks force researchers to make error-prone manual choices, such as picking the specific statistic best suited for either global or local shifts or tuning complex settings like [kernel bandwidths](https://en.wikipedia.org/wiki/Kernel_density_estimation#Bandwidth_selection) and [regularization](https://en.wikipedia.org/wiki/Regularization_(mathematics)#Tikhonov_regularization_(ridge_regression)) parameters.

![Three data scatter plots show distribution differences on x1 and x2 axes. They illustrate a global smooth shift, localized outlier differences in dashed circles, and hyperparameter tuning within a large circle labeled bandwidth 3.0.](https://storage.googleapis.com/gweb-research2023-media/images/f-Divergence-1.width-1250.png)

*In a simple two-sample test between two two-dimensional distributions (above blue and red), MMD excels at detecting global shifts like differences in mean (****left****) but can miss localized differences such as outliers (****middle****) or non-smooth differences that require hyperparameter tuning such as setting a bandwidth parameter (****right****).*

In addition to being hard in practice, two-sample testing as a verification method is flawed when verifying unlearning of ML models. Consider the example below showing how two models trained from scratch on the exact same data can produce different distributions. The blue distribution is the distribution of a model retrained without compromised data. However, its distribution is different from the standard (green) due to retraining with different batch sizes. This results in a false positive, indicating that the tested model is unsafe.

![A bell curve diagram illustrates the flaw of two-sample tests in unlearning. It shows a compromised model separated from two overlapping curves labeled tested model and reference golden standard model, which share harmless variance.](https://storage.googleapis.com/gweb-research2023-media/images/f-Divergence-2.width-1250.png)

*Using a two-sample test to verify unlearning yields false positives when the tested model has a different distribution that the standard the auditor is comparing to.*

Furthermore, [recent work](https://arxiv.org/abs/2510.16629) shows that an AI model can never perfectly “forget” data just by tweaking its current settings; unless it re-traces every step of its original training, it will always leave behind a permanent footprint of the information it was supposed to delete. Accordingly, achieving perfect “[retrain equivalence](https://proceedings.neurips.cc/paper/2021/hash/9627c45df543c816a3ddf2d8ea686a99-Abstract.html)” is fundamentally impossible for standard, local unlearning algorithms and a traditional two-sample test can always find a dependence on the “forget set”.

## The framework

We resolve this challenge by proposing a relative distance test that measures whether an unlearned model is distributionally closer to a safely retrained model or to the original, compromised one.

Our test acts as a highly adaptable statistical toolkit that leverages [f-divergences](https://en.wikipedia.org/wiki/F-divergence) to allow auditors to pinpoint highly specific types of data shifts, including:

- Chi-squared and Kullback-Liebler (KL) divergences: These are highly effective for identifying smooth and localized differences in data, such as outliers in physical models.
- Hockey-stick divergence: Specially captures definitions for privacy and unlearning, this divergence operates with a parameter that controls the degree of statistical indistinguishability. It effectively establishes an acceptable threshold, ignoring minor differences below a safety budget and only triggering an alert when a meaningful privacy breach occurs.

Calculating these divergences on high-dimensional, real-world data is notoriously difficult. To make these complex optimization problems tractable without requiring massive amounts of compute, we use [kernel regularization methods](https://arxiv.org/pdf/2409.14980) to estimate the differences efficiently.

Our adaptive testing approach automatically selects the best divergence and the optimal hyperparameter configurations to maximize the reliability of the test, entirely eliminating the need for sample splitting.

## Experiments

Because our proposed tests are general, we experimented across a wide variety of problems. We evaluated our framework on [perturbed uniforms](https://arxiv.org/abs/2110.15073) (synthetic two-sample benchmarks), as well as [the Expo1D outlier detection task](https://arxiv.org/abs/1806.02350) within physics datasets — a specialized area that uses ML to search for new physical phenomena outside the standard model of particle physics. We used high-energy physics data because that field requires the world’s most precise "difference detectors” — the idea being, if the framework can spot a rare particle that defies the laws of physics, it can spot a tiny privacy leak in an AI model.

We then shifted our primary focus to the critical, real-world applications of auditing differential privacy and evaluating machine unlearning:

- Privacy auditing: Differential privacy provides a framework for protecting user data by introducing calibrated noise, bounding the influence of any single individual. We tested multiple non-private mechanisms by sampling their outputs across two simulated datasets that differed by only one record. If a mechanism is truly private, the two resulting samples must be indistinguishable; if it is flawed, the test should flag the privacy violation.
- Machine unlearning evaluation: Instead of relying on the flawed approach of simply comparing a gold standard model (one retrained from scratch without the forgotten data) to the unlearned model, we leveraged a three-sample relative test, applying it to various established unlearning algorithms, including Selective Synaptic Dampening, pruning, and random label techniques. Our test evaluated whether the unlearned model distribution was closer to the safe gold standard model, or closer to the original, fully trained model that actively memorized the sensitive data.

![A diagram illustrates insufficient machine unlearning with a "Test Failed" label. High overlap between the curves of a compromised model and a tested model contrasts against a separate green golden standard curve.](https://storage.googleapis.com/gweb-research2023-media/images/f-Divergence-3.width-1250.png)

*Proposed framework for relative distance. If the tested model is closer to the compromised model than the retrained golden standard, the test flags an unlearning failure. If the tested model is closer to the golden standard, then the test doesn’t flag any failures.*

## Results

Our framework successfully recovered or outperformed all previous baseline methods with significantly less manual tuning.

The experimental results demonstrated that no single test consistently outperforms the others across every possible scenario. Instead, different f-divergences act as specialized sensors that "light up" for different types of localized data shifts. By using an aggregated approach across diverse statistics, our framework successfully caught subtle errors and anomalies that standard tests completely missed.

For privacy auditing, the hockey-stick divergence test proved to be a powerful and effective tool. Because it directly aligns with the mathematical foundations of pure differential privacy, it allows auditors to tightly control the acceptable degree of data shift. Our adaptive testing framework successfully caught privacy violations using significantly fewer data samples and requiring far less hyperparameter tuning than previous baseline testers.

![Two bar charts comparing Hockey-stick tester and DP-Auditorium methods across different variables for sample sizes n=500 and n=5,000.](https://storage.googleapis.com/gweb-research2023-media/images/f-Divergence-4.width-1250.png)

*Detection rate of non-private mechanisms (*[*from*](https://arxiv.org/abs/1603.01699) [*standard*](https://ieeexplore.ieee.org/document/9519405) [*auditing*](https://research.google/blog/dp-auditorium-a-flexible-library-for-auditing-differential-privacy/)*benchmarks). Our hockey-stick based tester outperforms previously studied techniques (*[*DP-Auditorium*](https://arxiv.org/abs/2307.05608)*) with fewer samples.*

In one notable instance, our framework detected violations in a specific [sparse vector technique mechanism](https://arxiv.org/abs/1603.01699) (SVT3) using only a few thousand samples, while previously studied [techniques](https://arxiv.org/abs/2307.05608) like [DP-Auditorium](https://arxiv.org/abs/2307.05608) required millions of samples to approximate the same violation detection rate.

Our findings also suggest a redefinition of how to evaluate machine unlearning. As shown in the table below, we observed that none of the approximate unlearning methods we evaluated were compliant with the strict, standard two-sample unlearning definition. Because two-sample tests simply look for any distributional difference, they incorrectly flagged perfectly safe, retrained models as unlearning failures.

In contrast, our proposed relative three-sample test successfully overcame this flaw. It correctly and consistently identified the safely retrained models as "safe". When evaluating the approximate unlearning algorithms, only the random label technique passed the evaluation.

Other popular methods, such as finetuning, pruning, and [Selective Synaptic Dampening](https://github.com/if-loops/selective-synaptic-dampening), were found to be ineffective at truly forgetting the targeted data. We emphasize that our primary goal in these experiments was the evaluation of the unlearning methodologies, rather than designing the algorithms themselves. Consequently, we used simplified implementations of these unlearning procedures; more rigorous setups will be required to rank unlearning methods in practical production environments.

![Table comparing a Standard Two-Sample Test against a New Three-Sample Test across six different unlearned machine learning methods.](https://storage.googleapis.com/gweb-research2023-media/images/f-Divergence-5.width-1250.png)

*Audit results for different (simplified) unlearning algorithms. Exact unlearning mechanisms retrain from scratch without access to forget data, and are thus safe by definition. However, two-sample tests incorrectly flag them as unsafe due to distributional differences with the “standard”. The three-sample test overcomes this issue.*

## Conclusion

Our newly proposed framework provides a much more precise, adaptable, and mathematically sound lens for examining ML behavior. By leveraging [regularized f-Divergence kernel tests](https://arxiv.org/pdf/2601.19755), researchers and auditors can now statistically prove whether a model is behaving unsafely or leaking data across a massive class of problems and complex distributional shifts.

As this field evolves, theoretically grounding our empirical observations to characterize exactly which specific divergence is optimal for other novel tasks remains an exciting direction for future work. Establishing tighter sample complexity bounds will also be a key focus to make these audits even more efficient.

## Acknowledgements

*The work described here was done jointly with Antonin Schrab and Arthur Gretton. We thank Nicole Mitchell and Eleni Triantafillou for insightful feedback, and Kimberly Schwede for the graphics and Mark Simborg for helpful edits.*

- Labels:
- Algorithms & Theory
- Responsible AI
- Security, Privacy and Abuse Prevention

## Quick links

- Paper

×

❮

❯

![f-Divergence-1](https://storage.googleapis.com/gweb-research2023-media/original_images/f-Divergence-1.png)

![f-Divergence-2](https://storage.googleapis.com/gweb-research2023-media/original_images/f-Divergence-2.png)

![f-Divergence-3](https://storage.googleapis.com/gweb-research2023-media/original_images/f-Divergence-3.png)

![f-Divergence-4](https://storage.googleapis.com/gweb-research2023-media/original_images/f-Divergence-4.png)

![f-Divergence-5](https://storage.googleapis.com/gweb-research2023-media/original_images/f-Divergence-5.png)
