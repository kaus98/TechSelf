---
title: "Using wearables to enable cardiovascular-kidney-metabolic (CKM) risk profiling for personalized coaching"
source: "Google Research Blog"
source_id: "google-research-blog"
category: "company"
url: "https://research.google/blog/using-wearables-to-enable-cardiovascular-kidney-metabolic-ckm-risk-profiling-for-personalized-coaching/"
author: ""
published: "2026-11-11"
fetched_at: "2026-12-14T14:31:35+00:00"
tags: []
---

# Using wearables to enable cardiovascular-kidney-metabolic (CKM) risk profiling for personalized coaching

_Original: https://research.google/blog/using-wearables-to-enable-cardiovascular-kidney-metabolic-ckm-risk-profiling-for-personalized-coaching/_

![Flow diagram and charts detailing a machine learning pipeline (SensorWM) that uses smartwatch biometrics to estimate health age, validate clinical prognostics, simulate counterfactual coaching paths, and generate safe, preferred lifestyle plans.](https://storage.googleapis.com/gweb-research2023-media/original_images/CKMHealthHero.png)

November 11, 2026

Zeinab Esmaeilpour and Ahmed A. Metwally, Research Scientists, Google Research

We introduce an investigational machine learning framework that translates passive wearable signals into a modifiable coachable health age, uses an action-conditioned world model to simulate personalized 12-week "what-if" habit trajectories, and expands to routine blood biomarkers to track early cardiovascular-kidney-metabolic (CKM) health.

## Quick links

- Coachable health age paper
- CKM wearables paper

Heart disease, kidney conditions, and metabolic disorders like [type 2 diabetes](https://www.nature.com/articles/nrdp201519) aren't isolated, they form an interconnected web known as [cardiovascular-kidney-metabolic (CKM) syndrome](https://www.ahajournals.org/doi/10.1161/CIR.0000000000001186). CKM progression often begins silently years before symptoms appear, shaped by everyday habits like movement, sleep, and cardiovascular activity. Catching these subtle shifts early offers the best chance to [reverse the trend](https://www.ahajournals.org/doi/10.1161/CIR.0000000000001453). Yet while smartwatches easily track what we did yesterday, moving from passive tracking to meaningful action is much harder: *How do my daily habits affect my CKM right now? And if I sleep 30 minutes longer or add a brisk walk to my routine, how much will my health improve over the next three months?*

Age is often seen as playing a part in answering these questions, but chronological age alone isn’t enough because two people born in the same year can have vastly different physiological health. While researchers have developed “[biological clocks](https://www.nature.com/articles/s41591-023-02296-6)” from blood tests or wearable sensors to estimate whether someone's body is aging faster or slower than their calendar age, most existing clocks aren't built for everyday coaching. Many are trained simply to estimate the birth year, latching onto traits you can't easily change, or act as black boxes that can't show how modifying a specific habit will shift your future health.

In “[Personalized health coaching via coachable health age and counterfactual wearable trajectories](https://arxiv.org/pdf/2611.08568)” and our companion study, “[Cardiovascular-Kidney-Metabolic Health Age Using Wearables and Blood Biomarkers](https://arxiv.org/abs/2603.27787)”, we introduce an investigational framework designed to close the loop between tracking a person’s health and actively improving it. The framework provides the following:

1. A coachable health age model: An interpretable health-age metric built entirely from modifiable daily behaviors and physiology captured passively by consumer wearables.
2. A sensor world model and counterfactual coaching system: A machine learning world model (SensorWM) trained on over 2.2 million person-weeks of wearable data that simulates personalized 12-week "what-if" health trajectories, paired with a language model agent that turns those simulations into realistic, clinician-vetted coaching plans.
3. Expansion to multi-organ CKM health: When routine blood tests are available, our framework can be expanded to combine wearable streams with lab biomarkers to detect early, subclinical strain across the heart, kidney, and metabolic systems.

![Flow diagram and charts detailing a machine learning pipeline (SensorWM) that uses smartwatch biometrics to estimate health age, validate clinical prognostics, simulate counterfactual coaching paths, and generate safe, preferred lifestyle plans.](https://storage.googleapis.com/gweb-research2023-media/images/CKMHealth1_Overview.width-1250.png)

*Overview of our framework, from estimating coachable health age and predicting long-term disease risk to simulating 12-week "what-if" habit trajectories for personalized coaching.*

## A health age metric you can actually move

To make a health metric useful for coaching, every input should be something that can be tracked continuously and influenced through daily choices. Rather than training a model to guess a person’s birth year, we grounded our coachable health age (CHA) model in published epidemiological studies linking everyday behaviors to cardio-metabolic disease risk. CHA integrates four core signals passively measured by consumer wearables — [resting heart rate](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0227709), [daily step count](https://link.springer.com/article/10.1007/s40279-016-0663-1), [sleep duration](https://www.nature.com/articles/s41591-024-03155-8), and [weekly Active Zone Minutes](https://support.google.com/googlehealth/answer/14236509#exp) — alongside optional markers like [VO2max,](https://link.springer.com/article/10.1007/s40279-021-01639-y) [sleep schedule regularity](https://www.jacc.org/doi/10.1016/j.jacc.2019.12.054), and [insulin resistance](https://www.nature.com/articles/s41586-026-10179-2), when available. Because active people often have lower resting heart rates and better sleep, we mathematically adjust for overlap across these signals so each habit contributes its distinct share to your *health age delta*, the difference between your CHA and chronological age. A negative delta (say, −3 years) means an individual's physiological profile appears younger than their chronological age, while a positive delta signals accelerated aging.

We validated this model across three independent cohorts:

- Predicting future disease (**All of Us research program**, *n* = 22,748): Across more than 68,000 person-years of consenting Fitbit and electronic health record follow-up, healthy participants who had a health age older than their calendar age at baseline were significantly more likely to develop hypertension, cardiovascular disease, or type 2 diabetes over the next eight years. Adding CHA to standard clinical metrics (age, sex, and BMI) significantly improved disease risk prediction, especially among adults under 50.
- Improvement over time (longitudinal Fitbit cohort, *n* = 1,464): Tracking users across consecutive 3-month windows over two years showed that among users with a sustained change in habits, the CHA decreased.
- Alignment with clinical health (**WEAR-ME study**): Unlike wearable aging clocks trained to predict chronological age, CHA aligned better with the modified American Heart Association's Life's Essential 8 cardiovascular score and metabolic syndrome severity score, as well as participants' own self-reported health.

![Two line graphs showcasing how Coachable Health Age predicts cardiometabolic risk and responds to short-term changes.](https://storage.googleapis.com/gweb-research2023-media/images/CKMHealth2_HealthAge2.width-1250.png)

*Across 18,423 disease-free participants in the All of Us cohort, those with a health age younger than or equal to their calendar age had significantly higher disease-free survival over 8 years (****left****), while 2-year longitudinal tracking shows that individuals can meaningfully lower their health age over 3-month windows (****right****).*

## Playing out "what-if" futures with a sensor world model

Knowing your health age tells you where you stand today. Turning that number into a personalized plan requires answering a "what-if" (or counterfactual) question: *What will happen to my body over the next 12 weeks if I change specific habits, and which plan can I realistically stick with?*

Simply plugging new step or sleep targets into a static calculator misses how the body adapts as a connected system. When you consistently move more and sleep better over several weeks, your resting heart rate and heart rate variability gradually improve too, creating extra health benefits downstream.

To capture these dynamics, we developed Sensor World Model (SensorWM), an action-conditioned world model pre-trained on 2.28 million person-weeks of de-identified data from roughly 100,000 consenting Fitbit users. Given two weeks of baseline wearable data, SensorWM forecasts how 20 physiological markers will evolve over the next 12 weeks under different daily steps, sleep, and cardio routines, outperforming general-purpose time-series foundation models like [TimesFM](https://research.google/blog/a-decoder-only-foundation-model-for-time-series-forecasting/) while preserving the clinical patterns associated with diabetes, hypertension, and insulin resistance.

We paired SensorWM with a feasibility-constrained optimizer and a language model coaching agent to do three things:

1. Simulate: SensorWM rolls out 125 candidate 12-week habit combinations for each person, comparing them against a "status-quo" projection if habits stay the same.
2. Filter for realism and safety: The most aggressive workout plan doesn't help if it causes burnout in week two. Our optimizer weighs projected health-age reductions against each person's historical habit flexibility and clinical safety bounds, picking a more ambitious target (−2.3 years) for someone with high baseline flexibility, and a gentler ramp (−1.3 years) for someone whose routine is more constrained.
3. Coach: The language model translates the top-ranked pathways into a supportive, progressive 12-week coaching plan.

![Flowchart of Counterfactual Coach optimization, showing trajectory simulation, feasibility scoring, and user-level results.](https://storage.googleapis.com/gweb-research2023-media/images/CKMHealth3_SensorWM.width-1250.png)

*SensorWM simulates 12-week physiological responses under candidate habit changes and balances health-age improvement against each person's historical habit flexibility.*

### Put to the test by lifestyle coaches and clinicians

Does grounding a language model in world-model simulations actually produce better guidance than giving the exact same model a user's wearable history alone?

We ran a blinded, head-to-head study with five certified lifestyle coaches and five board-certified primary care and lifestyle medicine physicians across 49 participant profiles spanning five behavioral personas (490 paired reviews total), alongside automated evaluations across the full [WEAR-ME](https://www.nature.com/articles/s41586-026-10179-2) cohort (*n* = 2,780).

- Strong expert preference: Lifestyle coaches chose the counterfactual-grounded plan as the best overall plan in 71.4% of evaluations (p < 0.001) and rated it more likely to drive long-term adherence in 71.0% of evaluations (p < 0.001).
- Clinician-verified safety: Physicians rated 99.2% of counterfactual plans within safe exercise intensity limits and 97.6% accurate on physiological claims.
- Why it worked: Both coaches and clinicians highlighted that showing people a concrete contrast between their "status-quo" trajectory and achievable "what-if" options (92% vs. 8% among clinicians) gave them a clear, motivating reason to act and a stronger sense of agency (97% vs. 59%).

![Overview of a 50-person human study design evaluating side-by-side coaching plans across clinical and expert rubrics.](https://storage.googleapis.com/gweb-research2023-media/images/CKMHealth4_Eval.width-1250.png)

*In blinded evaluations by certified lifestyle coaches and board-certified clinicians, counterfactual-grounded coaching plans were preferred nearly 3-to-1 over generic wearable-grounded plans while meeting 99.2% clinical safety standards.*

## Zooming in on organ systems: Adding routine blood biomarkers for CKM health

Because our health age model is modular, it can easily incorporate routine clinical lab tests when available. In our [companion study](https://arxiv.org/abs/2603.27787), we expanded the framework to profile CKM syndrome across individual organ systems, pairing continuous wearables with occasional blood biomarkers that alone miss day to day lifestyle patterns.

![System diagram of the CKM Health Age framework and three illustrative patient profiles with varying aging rates.](https://storage.googleapis.com/gweb-research2023-media/images/CKMHealth5_Framework.width-1250.png)

*Conceptual framework of the multimodal CKM health age model, integrating wearable physiology with organ-specific blood biomarkers across diverse aging profiles.*

Early CKM decline rarely causes symptoms, and occasional clinic blood draws miss day-to-day lifestyle patterns. Evaluated in 819 WEAR-ME participants, our multimodal CKM health age model combines continuous wearable signals (resting heart rate, steps, active zone minutes, and sleep) with three routine blood biomarkers: cholesterol-to-HDL ratio (cardiovascular), [eGFR](https://www.acpjournals.org/doi/10.7326/0003-4819-150-9-200905050-00006) (kidney filtration), and [HOMA-IR](https://link.springer.com/article/10.1007/bf00280883) (metabolic insulin resistance).

By measuring how far each marker departs from healthy clinical thresholds (a normalized deviance score), the CKM model revealed that multi-organ aging doesn't follow a single template: while metabolic and cardiovascular strain are often correlated, early kidney decline frequently appears independently. Moreover, the resulting CKM health age gap aligned closely with both objective clinical scores (modified Life's Essential 8 *r* = −0.58; metabolic syndrome severity *r* = 0.65) and how healthy participants felt day to day.

![Heatmap displaying clustered health deviance scores across kidney, metabolic, and cardiovascular systems for study participants.](https://storage.googleapis.com/gweb-research2023-media/images/CKMHealth6_Correlation.width-1250.png)

*Population-level heterogeneity across kidney, metabolic, and cardiovascular systems (teal = healthier than reference; brown = subclinical strain), showing why personalized multi-organ profiling matters.*

## Looking ahead

Together, these studies show how consumer wearables and machine learning can help shift personal health from looking in the rearview mirror to navigating the road ahead. While our evaluations were conducted offline using retrospective research cohorts, and these models are investigational research prototypes rather than clinical diagnostic tools, they lay the foundation for future prospective trials testing how interactive "what-if" coaching can help people build lasting habits and improve their long-term health.

## Acknowledgements

*The research described here is joint work across Google Research and partnering teams. Contributors include Zeinab Esmaeilpour, Simon A. Lee, Menglian Zhou, Marius Guerard, Sohrab Sidhu, Alexandru Solot, Hamid Palangi, Pramod Rudrapatna, Ming-Zher Poh, Max A. Xu, Daniel McDuff, Dimitrios Antos, Yuzhe Yang, Jeffrey N. Chiang (from UCLA), Anthony Z. Faranesh, Conor Heneghan, Lindsey Sunden, Mark Malhotra, Cathy Speed, Javier L. Prieto, Shwetak Patel, A. Ali Heydari, and Ahmed A. Metwally.*

- Labels:
- Health & Bioscience
- Machine Intelligence

## Quick links

- Coachable health age paper
- CKM wearables paper

×

❮

❯

Three-panel diagram showing coachable health age estimation, clinical prognostic validation, and trajectory forecasting with SensorWM.

Two line graphs showcasing how Coachable Health Age predicts cardiometabolic risk and responds to short-term changes.

Flowchart of Counterfactual Coach optimization, showing trajectory simulation, feasibility scoring, and user-level results.

Overview of a 50-person human study design evaluating side-by-side coaching plans across clinical and expert rubrics.

System diagram of the CKM Health Age framework and three illustrative patient profiles with varying aging rates.

Heatmap displaying clustered health deviance scores across kidney, metabolic, and cardiovascular systems for study participants.
