---
title: "Bringing foundational models to the front lines of TB screening"
article: "bringing-foundational-models-to-the-front-lines-of-tb-screening-3c115b0c.md"
source: "Google Research Blog"
url: "https://research.google/blog/bringing-foundational-models-to-the-front-lines-of-tb-screening/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:38:32+00:00"
---

# Summary: Bringing foundational models to the front lines of TB screening

## Summary
Tuberculosis (TB) remains a major global health crisis, claiming an estimated 1.23 million lives annually, often due to limited access to expert radiology in high-burden areas. Google Research has advanced this fight by developing open foundation models, such as MedGemma, and deploying AI tools like Nexus AI to interpret chest radiographs (CXRs) with expert-level accuracy. These efforts have successfully translated research into real-world tools, enabling rapid screening in diverse settings, including the Mponeng Gold Mine, and supporting national initiatives like Indonesia's goal to screen 50 million citizens.

## Key points
- AI tools were demonstrated to detect active pulmonary TB in CXRs at performance levels matching experienced radiologists (2019 benchmark).
- The model was ranked among the top-performing TB screening algorithms globally by the Stop TB Partnership in *The Lancet Digital Health* (August 2021).
- A prospective, multi-site validation in *NEJM AI* (September 2024) confirmed high sensitivity across diverse patient populations.
- Nexus AI translated the algorithms into a certified clinical diagnostic tool, achieving CE MDR class IIb certification and ISO 13485 compliance.
- Nexus AI is currently deployed in 40 healthcare facilities across six countries, having screened over 25,000 radiographs, reducing turnaround time to under 45 seconds.
- Open-sourced tools include chest X-ray embeddings and MedSigLIP (a vision-language model), allowing local fine-tuning with modest datasets.
- MedGemma, an open-weight multimodal model, can synthesize radiographic findings with clinical history and runs locally on-device.
- The Indonesian Ministry of Health is fine-tuning MedGemma and MedSigLIP on domestic CXRs to maintain data sovereignty while screening 50 million citizens annually.

## Why it matters
Software engineers and data practitioners should care because these open foundations (MedGemma, MedSigLIP) provide ready-to-use, high-performance models that can be adapted for specific local needs without massive compute resources. Data practitioners in public health benefit from the proven deployment pathways and the ability to build sovereign, locally-run AI solutions.
