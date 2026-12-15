---
title: "10 years: From a landmark paper to one million AI eye screenings"
source: "Google Research Blog"
source_id: "google-research-blog"
category: "company"
url: "https://research.google/blog/10-years-from-a-landmark-paper-to-one-million-ai-eye-screenings/"
author: ""
published: "2026-12-11"
fetched_at: "2026-12-14T11:29:17+00:00"
tags: []
---

# 10 years: From a landmark paper to one million AI eye screenings

_Original: https://research.google/blog/10-years-from-a-landmark-paper-to-one-million-ai-eye-screenings/_

![A masked patient rests her chin on a retinal fundus camera during a diabetic retinopathy eye screening while a masked clinician operates the device.](https://storage.googleapis.com/gweb-research2023-media/original_images/AIEyeScreeningsFigure1-RetinalFundusScreening.png)

December 11, 2026

Yossi Matias, VP Google and GM, Google Research

Ten years since our 2016 landmark JAMA paper on using machine learning to detect diabetic retinopathy. Reflecting on how the research evolved to a licensed AI model adapted by third party partners in clinics, with more than one million screenings across India, Thailand, and Australia.

## Quick links

- 10 years of AI in healthcare
- 2026 Nature Medicine paper
- 2016 JAMA paper

Diabetic retinopathy is a leading cause of preventable, irreversible blindness: more than 400 million people living with diabetes globally are at risk, and over half live in the Asia-Pacific region where there is a severe shortage of eye specialists. Ten years ago, Google Research [published](https://jamanetwork.com/journals/jama/fullarticle/2588763) a study demonstrating that deep learning could be used to [screen for diabetic retinopathy](https://research.google/blog/deep-learning-for-detection-of-diabetic-eye-disease/) as accurately as eye doctors, using retinal photos.

Our AI research model for diabetic retinopathy screening has since enabled our partners to conduct over one million AI-powered screenings for patients across hundreds of clinics in India, Thailand, and Australia. This milestone demonstrates the profound potential to apply AI to global healthcare challenges and to detect disease. Through this journey, we’ve gained practical insights into what it takes for partners to translate breakthrough research into effective clinical care.

## From a research paper to real-world screening

Medical imaging-based screening is an apt use case for AI because deep learning models excel at identifying subtle visual patterns, and they can do this both quickly and at scale. Our 2016 study in [*JAMA*](https://jamanetwork.com/journals/jama), "[Development and validation of a deep learning algorithm for detection of diabetic retinopathy in retinal fundus photographs](https://jamanetwork.com/journals/jama/fullarticle/2588763)", showed that a [convolutional neural network](https://en.wikipedia.org/wiki/Convolutional_neural_network) trained on retinal images could detect referable diabetic retinopathy with high sensitivity and specificity. The accuracy was on par with ophthalmologists. We trained the model on more than 128,000 retinal images, with grades from a panel of 54 ophthalmologists, and validated it on two separate datasets of nearly 12,000 images.

Ten years later, third-party partners licensing our AI research model have adapted it to real-world use cases. In practice, a patient sits in front of a [fundus](https://en.wikipedia.org/wiki/Fundus_(eye)) camera and a nurse takes a photograph of the back of the eye. A partner’s software using the model then analyzes the image and can flag signs of disease during the visit. This ability to deliver rapid results — vs. weeks after a screening — transforms the patient experience and supports timely, preventative action. Patients who need care can be referred to eye specialists immediately, potentially resulting in [better adherence](https://catalyst.nejm.org/doi/pdf/10.1056/CAT.21.0096). And since nurses can manage the screenings, specialists have more time to focus on patients who need treatment.

## A responsible, local, partner-led approach

We [previously shared lessons](https://www.nature.com/articles/s41591-023-02293-9) from early pilot studies that focused on the importance of data quality in building and evaluating robust models and leveraging multidisciplinary expertise to successfully transition from research to real-world use. More recently, we detailed in [*Nature Medicine*](https://www.nature.com/nm/) the "[Practical lessons in the global scaling of clinical AI: from one hospital to over a million patients screened](https://www.nature.com/articles/s41591-026-04643-9)" where high accuracy in a controlled setting is only the starting point. Our work in India, Thailand, and Australia demonstrates that the real-world usefulness of AI tools depends on partnerships, workflows, and trust.

## Watch the film

[Link to Youtube Video](https://www.youtube.com/watch?v=UwyRYSQ5CGU)

## Watch the film

[Link to Youtube Video](https://www.youtube.com/watch?v=h_W9dZjdii0)

***Left:****Dr. R. Kim, Chief Medical Officer of Aravind Eye Care System, and Yossi Matias discuss their collaboration in validating AI for diabetic retinopathy screenings.* ***Right:****In Western Australia, Outback Tom meets with eye specialist Dr. Angus Turner to discuss the importance of eye screening for people with diabetes, and how AI can help.*

The decade-long journey highlights several core principles for supporting the responsible deployment of AI in healthcare:

- Turning to partners with local knowledge: Hospital infrastructure, internet connectivity, camera hardware, and referral pathways all vary across different settings. Local organizations bring a deep understanding of their patients, infrastructure, and local regulatory landscapes. To scale safely across diverse healthcare ecosystems, we licensed the AI model to local partners who own the deployment. Since then, Forus Health and Aurolab (under Aravind Eye Hospital) in India and Perceptra in Thailand have secured local regulatory approvals. Separately, in Australia, Lions Eye Institute’s implementation of the model is currently used under the Therapeutic Goods Administration Authorised Prescriber pathway. These partners have a combined goal to provide over 6 million screenings in 10 years at no cost to patients.

- Prioritizing equitable healthcare and local validation: In remote Western Australia, Indigenous Australians are an understudied ethnic group who suffer disproportionately from diabetic-retinopathy-related blindness. Four in five living with diabetes miss recommended eye exams. Our partner Lions Eye Institute prioritized validating the AI model specifically for Indigenous populations before deploying their tool in mobile clinics and remote outposts.

- Gathering evidence for national adoption: Different stakeholders, such as clinicians, hospital administrators, regulators, and ministries, each require different forms of proof as to the effectiveness of a new tool. Through a series of research pilots and studies, we built evidence together with partners. In India, we evaluated the performance of the model in a 3,000-patient research study and observed results post-deployment in a follow-up study with Aravind Eye Hospital. In Thailand, a prospective study with nearly 8,000 patients measured real-world performance and feasibility, while a 30,000-patient implementation study funded by Thailand’s Health Systems Research Institute compared screening with the model against human graders. Specialists reviewed every referral plus a random 10% sample of non-referrals, so the model was always checked during evaluation. The rigorous testing of the model in the national screening program along with a cost-utility analysis helped pave the way for national policy integration.

- Building trust through human-centered research: In partnership with Rajavithi Hospital and the Ministry of Public Health in Thailand, local partners integrated the AI model into the national screening program across more than 140 hospitals in the country. When visiting the non-communicable disease clinic in Thailand in 2022 to see the program firsthand, our researchers observed nurses screen roughly 20 patients in just 30 minutes. That efficiency was made possible in part due to early participatory research workshops with frontline nurses and camera operators, which helped reduce the rate of ungradable images and build trust with local frontline workers on the ground.

- Solving for last-mile continuity of care: An accurate screening is only useful if a patient knows to get screened and can later access treatment as needed. In India, roughly half of people with diabetes are unaware of their condition. The Aravind Eye Hospital integrated finger-prick blood glucose testing directly into eye screening centers to identify at-risk patients. To overcome the financial and travel barriers that caused patients to miss follow-up appointments at distant hospitals, Aravind embedded teleophthalmology consultations directly within rural vision centers so that patients flagged by their AI-integrated system could speak with a specialist immediately. This helped the network scale to about 1,000 screenings a day across more than 100 hospitals and rural vision centers, and turned AI-assisted scaled screening into actionable care.

![A masked nurse operates a retinal fundus camera to screen a patient at a non-communicable disease clinic in Thailand while clinicians and visiting researchers observe.](https://storage.googleapis.com/gweb-research2023-media/images/AIEyeScreeningsFigure2-ThailandClinicScreening.width-800.jpg)

![Clinicians and visiting researchers wearing masks gather around a computer monitor to review AI-assisted diabetic retinopathy screening results with a nurse at a clinic in Thailand.](https://storage.googleapis.com/gweb-research2023-media/images/AIEyeScreeningsFigure3-ThailandClinicReview.width-800.jpg)

*With Dr. Paisan Ruamviboonsuk, nurses and patients conducting diabetic retinopathy screenings at Rajavithi Hospital in Bangkok.*

*"The AI model has demonstrated its ability to ease the workload of primary screeners while delivering cost savings from a societal perspective. Primary care teams across all Thai regions already have hands-on experience with the system. To ensure long-term sustainability, we are now entering the next phase of integrating AI-based diabetic retinopathy screening directly into nationwide Hospital Information Systems."*

*—*Dr. Paisan Ruamviboonsuk, a retinal specialist and clinical professor of ophthalmology at Rajavithi Hospital in Bangkok, Thailand. Under Dr. Ruamviboonsuk’s leadership, Rajavithi Hospital was one of our earliest research collaborators.

## Looking ahead: Open foundation models for healthcare

Ten years and a million screenings later, the biggest lesson is that lasting clinical impact can depend as much on long-term partnerships and an understanding of the local healthcare landscape, as it does on novel technology. To further accelerate the development and adoption of AI in healthcare and meet the needs of clinicians and patients globally, we’ve more recently released the Health AI Developer Foundations (HAI-DEF) including [MedGemma](https://developers.google.com/health-ai-developer-foundations), an open model for health AI developers that has been downloaded over 10 million times to date. Developers and health systems can adapt, fine-tune, and must independently validate prior to use, these foundation models for specific use cases to meet the needs of their communities, and can host them within their own secure infrastructure. Last week, we released [MedGemma 2](https://research.google/blog/introducing-medgemma-2-our-most-capable-open-model-for-health-ai-developers/) with new advanced capabilities to support developers building agentic workflows. By pairing open, customizable building blocks with local ownership and human-centered deployment, we hope to further empower health systems around the world and bring quality care closer to every patient in the decade ahead.

See also [our companion blog](https://blog.google/innovation-and-ai/technology/health/10-years-health-ai-research/) with reflections about a decade of peer-reviewed health AI research.

## Acknowledgements

*This work reflects a decade of collaboration across teams at Google, Verily, and our clinical partners, including Aravind Eye Hospital and Aurolab, Forus Health, Rajavithi Hospital and the Thai Ministry of Public Health, Perceptra, and Lions Outback Vision at the Lions Eye Institute.*

- Labels:
- Health & Bioscience
- Machine Intelligence

## Quick links

- 10 years of AI in healthcare
- 2026 Nature Medicine paper
- 2016 JAMA paper

×

❮

❯

A masked nurse operates a retinal fundus camera to screen a patient at a non-communicable disease clinic in Thailand while clinicians and visiting researchers observe.

Clinicians and visiting researchers wearing masks gather around a computer monitor to review AI-assisted diabetic retinopathy screening results with a nurse at a clinic in Thailand.
