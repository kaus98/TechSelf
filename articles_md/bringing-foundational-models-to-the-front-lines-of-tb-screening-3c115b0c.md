---
title: "Bringing foundational models to the front lines of TB screening"
source: "Google Research Blog"
source_id: "google-research-blog"
category: "company"
url: "https://research.google/blog/bringing-foundational-models-to-the-front-lines-of-tb-screening/"
author: ""
published: "2026-10-23"
fetched_at: "2026-12-14T14:35:00+00:00"
tags: []
---

# Bringing foundational models to the front lines of TB screening

_Original: https://research.google/blog/bringing-foundational-models-to-the-front-lines-of-tb-screening/_

![A Nexus AI software interface displaying a chest X-ray with three circled lung areas marked as "TB Suggestive" and "FIR".](https://storage.googleapis.com/gweb-research2023-media/original_images/AIforTBScreening2_Xray.png)

October 23, 2026

Preeti Singh, Lead, Technical Program Manager, and Shravya Shetty, Distinguished Software Engineer, Google Research

Tuberculosis remains one of the world's deadliest infectious diseases, claiming an estimated 1.23 million lives each year. Despite decades of global investment, too many cases go undetected in the communities that carry the highest burden. Over the past five years, we’ve worked to change that trajectory, moving from early research benchmarks toward open foundation models that could be tuned and deployed at the point of care.

## Quick links

Getting access to timely healthcare often comes down to an accident of geography: where you live, what resources your local clinic possesses, and whether a specialist is within reach.

Nowhere is this disparity more acute than in the fight against tuberculosis (TB). Despite being preventable and curable, TB claims more than 1.23 million lives annually. A primary bottleneck is radiology: For those in high-burden settings, from people who live in remote rural areas to miners working deep underground, radiologists are scarce, and imaging infrastructure is often days away. As a result, millions of active cases go undetected, perpetuating transmission.

Over the past several years, our team across [Google Research](https://research.google/?_gl=1*1y3jqzv*_ga*NjEzMzM0ODE3LjE3ODA2ODE2OTM.*_ga_163LFDWS1G*czE3OTI1NTY0NTQkbzIxJGcxJHQxNzkyNTU2NDU0JGo2MCRsMCRoMA..) and [Google for Health](https://health.google/) has worked to change that trajectory: moving from an AI-based tool that builds on [our existing work in medical imaging](https://blog.google/innovation-and-ai/technology/health/tuberculosis-screening-ai-io-2021/) to identify people with presumptive TB for follow-up testing to prospective clinical trials, regulatory clearance with local partners, and ultimately open foundation models like [MedGemma](https://research.google/blog/medgemma-our-most-capable-open-models-for-health-ai-development/) that empower public health systems worldwide. This week at [IDWeek 2026](https://idweek.org/) in Washington, D.C., we are sharing how we’re bringing health AI research to reality, and how foundational models can democratize TB screening at global scale.

## Proving AI-based tools can read chest radiographs

Our work began with a fundamental question: Can AI-based tools interpret [chest radiographs](https://en.wikipedia.org/wiki/Chest_radiograph) (CXRs) with the accuracy of an expert radiologist for TB screening?

Chest radiography is the frontline imaging modality for pulmonary screening, but detecting subtle signs of TB like [apical infiltrates](https://radiopaedia.org/articles/pulmonary-infiltrate) (fluid in the top portion of the lung) and [cavitary lesions](https://radiopaedia.org/articles/pulmonary-cavity-1?lang=us) (tissue damage) requires specialized expertise that is rarely available in rural clinics. In 2019, we [published a benchmark](https://blog.google/innovation-and-ai/technology/health/tuberculosis-screening-ai-io-2021/) in [*Radiology*](https://pubs.rsna.org/journal/radiology), demonstrating that deep learning algorithms could detect active pulmonary TB at performance levels matching experienced radiologists.

Real-world utility, however, demands independent verification. In August 2021, the [Stop TB Partnership](https://www.stoptb.org/) evaluated [automated computer-aided detection](https://en.wikipedia.org/wiki/Computer-aided_detection) (CAD) software across diverse patient cohorts in [*The Lancet Digital Health*](https://doi.org/10.1016/S2589-7500(21)00116-3), ranking our model among the [top-performing TB screening algorithms](https://doi.org/10.1016/S2589-7500(21)00116-3) globally. That year, WHO also [recommended CAD](https://www.who.int/publications/i/item/9789240022676) for TB screening and triage. In September 2024, in [*NEJM AI*](https://ai.nejm.org/doi/full/10.1056/AIoa2400018), we detailed a [prospective, multi-site validation](https://ai.nejm.org/doi/full/10.1056/AIoa2400018) demonstrating that AI-assisted screening maintains high sensitivity (minimizing missed cases) across diverse patient populations, while also reliably detecting other incidental pulmonary and cardiac abnormalities.

## Navigating the translation gap

In medical AI, publishing a paper is only the beginning. Between an algorithmic model and a trusted bedside tool lies the "translation gap": making software reliable across varied X-ray machines and offline settings, integrating it into clinical workflows, and meeting medical device regulations.

With this in mind, we partnered with [Nexus AI](https://blog.google/intl/en-africa/company-news/outreach-and-initiatives/meet-the-pretoria-team-using-ai-to-spot-lung-disease-in-as-little-as-45-seconds/), a Pretoria-based medical technology company, and they translated our chest X-ray algorithms into a certified clinical diagnostic tool. Navigating the regulatory landscape required extensive audits:

- **CE MDR class IIb certification**: Under the European Union’s Medical Device Regulation (EU MDR 2017/745), Nexus AI achieved Class IIb certification — a rigorous designation that verifies the tool is safe for real-world patient care based on prospective clinical evaluations.
- Quality standards: Nexus AI obtained certified compliance with ISO 13485 for medical device quality management.
- Global access: Nexus AI signed an agreement with FIND to pursue the World Health Organization Pre-qualification (WHO PQ), which is essential for international procurement through global agencies, alongside an ongoing pathway toward the U.S. FDA clearance.

![A yellow Nexus AI portable imaging device on a stand, positioned near a digital display screen.](https://storage.googleapis.com/gweb-research2023-media/images/AIforTBScreening_1_NexusAIDevice.width-1250.jpg)

*The Nexus AI device screens chest X-rays for lung diseases like TB in as little as 45 seconds.*

## Frontline impact: Reaching patients where they are

Today, Nexus Intelligence is actively deploying this technology where diagnostic access is most urgently needed.

Across [six countries](https://blog.google/intl/en-africa/company-news/outreach-and-initiatives/meet-the-pretoria-team-using-ai-to-spot-lung-disease-in-as-little-as-45-seconds/) — South Africa, Sierra Leone, and Côte d'Ivoire, with expansions underway in the Democratic Republic of the Congo, Zambia, and Cameroon — Nexus AI’s tool operates in approximately 40 healthcare facilities. To date, over 90 clinicians have evaluated more than 25,000 [chest radiographs](https://en.wikipedia.org/wiki/Chest_radiograph), reducing turnaround times from weeks to under 45 seconds, accelerating rapid triage while empowering healthcare professionals to make final clinical decisions.

Our collaboration commits to health equity: Nexus AI has delivered more than 3,000 free screenings to under-resourced public clinics, progressing toward a goal of 10,000 sponsored screenings annually**.**

## Screening at the extremes: The Mponeng Gold Mine

Perhaps no deployment better illustrates meeting patients where they are than the work done at the [Mponeng Gold Mine](https://en.wikipedia.org/wiki/Mponeng_Gold_Mine) in South Africa, one of the deepest mines in the world. Deep-shaft miners face chronic silica dust exposure and an [elevated risk of pulmonary disease](https://www.cdc.gov/niosh/topics/silica/). In partnership with the [Stop TB Partnership](https://www.stoptb.org/)**,** [Harmony Gold Mine](https://www.harmony.co.za/), and the [South African Department of Health](https://www.health.gov.za/), Nexus AI deployed ultra-portable digital X-ray kits and offline AI four kilometers underground. Miners are screened on-site within seconds, and those flagged with presumptive TB can be immediately referred for confirmatory molecular testing. Screening, triage and confirmatory testing can now happen in a single visit, compressing a pathway that often takes weeks.

## From point solution to open foundations: HAI-DEF and MedGemma

A custom solution with a single partner cannot address the global TB burden alone. To scale impact, we shifted from isolated deployments to building open, adaptable foundations that allow developers and health ministries to create solutions tailored to local needs.

Through the [Health AI Developer Foundations](https://goo.gle/hai-def) (HAI-DEF), we open-sourced our [chest X-ray embeddings](https://research.google/blog/helping-everyone-build-ai-for-healthcare-applications-with-open-foundation-models/) and [MedSigLIP](https://developers.google.com/health-ai-developer-foundations/medsiglip), a lightweight vision-language model trained to align medical images, such as chest X-rays, with the clinical language used to describe them. Because MedSigLIP understands both images and text, developers can use it to classify or search images with plain-language labels, or fine-tune it for a specific task with only a small set of local examples. This lets local teams build specialized models on modest regional datasets and reach strong performance without massive compute resources.

Building on this, we released [MedGemma](https://research.google/blog/medgemma-our-most-capable-open-models-for-health-ai-development/), a family of open-weight multimodal models (4B and 27B parameter configurations). MedGemma advances from basic classification to multimodal clinical reasoning: it synthesizes radiographic findings with clinical history, answers clinician queries in natural language, and runs locally on-device without internet access. Since its launch, MedGemma has seen more than [10 million downloads](https://blog.google/innovation-and-ai/technology/health/medgemma-global-healthcare) worldwide.

![A Nexus AI software interface displaying a chest X-ray with three circled lung areas marked as "TB Suggestive" and "FIR".](https://storage.googleapis.com/gweb-research2023-media/images/AIforTBScreening2_Xray.width-1250.png)

*Nexus AI’s application analyzes a chest X-ray integrating models, which highlights findings that are not consistent with normal lung fields, including findings suggestive of tuberculosis, and when further investigation is required (FIR)*.

## Sovereign scale: Supporting Indonesia’s national TB initiative

Open models help enable public health systems to build sovereign solutions that protect patient privacy. In Southeast Asia, the [Ministry of Health of Indonesia](https://tbindonesia.or.id/) is addressing the world's second-highest TB burden with an ambitious goal: screening [50 million citizens annually](https://blog.google/innovation-and-ai/technology/health/medgemma-global-healthcare) to eradicate the disease.

Reviewing [50 million X-rays](https://blog.google/innovation-and-ai/technology/health/medgemma-global-healthcare) manually is infeasible, and proprietary cloud software poses data residency challenges. Instead, the Ministry is fine-tuning [MedGemma](https://research.google/blog/medgemma-our-most-capable-open-models-for-health-ai-development/) and [MedSigLIP](https://developers.google.com/health-ai-developer-foundations/medsiglip) on domestic [chest radiographs](https://en.wikipedia.org/wiki/Chest_radiograph). Because the models run on local infrastructure, patient data remains within national borders, giving health leaders full sovereignty over clinical deployment.

## Complementary screening: Bioacoustics with HeAR

Recognizing that imaging equipment cannot reach every remote health post, Google Research also developed [Health Acoustic Representations (HeAR)](https://blog.google/innovation-and-ai/technology/health/ai-model-cough-disease-detection/). Trained on over [300 million audio segments](https://arxiv.org/abs/2403.02522), HeAR enables non-invasive acoustic screening from cough sounds recorded on a standard smartphone [microphone](https://developers.google.com/health-ai-developer-foundations/hear).

HeAR is being utilized through collaborative research across sub-Saharan Africa with [CIDRZ](https://www.cidrz.org/) (Zambia), the [Aurum Institute](https://www.auruminstitute.org/) (Ghana, supported by a $250,000 Google.org grant), and [HELINA](https://helina.info/)’s $1.5 million regional collaborative. Together, acoustic triage (HeAR), mobile X-ray screening (HAI-DEF), and multimodal clinical reasoning (MedGemma) offer communities an integrated diagnostic cascade of tools for underserved populations.

## Looking ahead

The journey from a laboratory algorithm to a CE-certified tool used in clinics across six countries has shown us what it takes to turn research into real-world impact: rigorous science, open developer platforms, and dedicated local partnerships. Because our partners know their communities best, they are now taking this work further. Nexus AI is expanding to new countries, Indonesia is integrating TB screening into its national program, and CIDRZ, the Aurum Institute and HELINA are building the clinical evidence for cough-based triage. Our role is to help equip them with open models, foundational research and ongoing support, so that more people with TB are diagnosed and treated sooner.

At IDWeek 2026, we look forward to connecting with the infectious disease and public health communities as we work together to expand equitable care.

## Acknowledgements

*We thank our collaborators at* [*Nexus AI*](https://blog.google/intl/en-africa/company-news/outreach-and-initiatives/meet-the-pretoria-team-using-ai-to-spot-lung-disease-in-as-little-as-45-seconds/)*,* [*Stop TB Partnership*](https://www.stoptb.org/)*,* [*UNOPS*](https://www.unops.org/)*,* [*CIDRZ*](https://www.cidrz.org/)*,* [*Aurum Institute*](https://www.auruminstitute.org/)*,* [*HELINA*](https://helina.info/)*,* [*Harmony Gold Mine*](https://www.harmony.co.za/)*, the* [*South African Department of Health*](https://www.health.gov.za/)*, and the Indonesian Ministry of Health for their clinical leadership and dedication to global health equity.*

- Labels:
- Generative AI
- Health & Bioscience

## Quick links

×

❮

❯

A yellow MinXray Nexus AI portable imaging device on a stand, positioned near a digital display screen.

A Nexus AI software interface displaying a chest X-ray with three circled lung areas marked as "TB Suggestive" and "FIR".
