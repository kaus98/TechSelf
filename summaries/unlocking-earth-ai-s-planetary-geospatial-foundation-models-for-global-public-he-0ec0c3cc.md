---
title: "Unlocking Earth AI’s planetary geospatial foundation models for global public health"
article: "unlocking-earth-ai-s-planetary-geospatial-foundation-models-for-global-public-he-0ec0c3cc.md"
source: "Google Research Blog"
url: "https://research.google/blog/earth-ais-planetary-geospatial-foundation-models-for-global-public-health/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:33:29+00:00"
---

# Summary: Unlocking Earth AI’s planetary geospatial foundation models for global public health

## Summary
Google Earth AI's Population Dynamics Foundation Model (PDFM) demonstrates a new paradigm for global public health by integrating self-supervised, pre-trained geospatial representations into existing epidemiological workflows. Across five case studies, PDFM showed it can enhance statistical and ML models without requiring task-specific fine-tuning, matching or improving conventional inputs. The model successfully addressed data gaps, temporal lags, and siloed data across diverse health challenges, leading to significant quantitative gains in prediction accuracy and resource targeting.

## Key points
- PDFM synthesizes privacy-preserving signals into location embeddings refreshed monthly, including search trends, built-environment/mobility, and environmental determinants.
- The model is task-agnostic, providing ready-to-use geospatial context for various disease domains.
- In MMR vaccination studies (US–Canada Border), PDFM increased explained variance by +36% by capturing cross-border spillovers.
- For Cardiovascular disease (CVD) nowcasting in the US, PDFM showed comparable accuracy to census models while being much fresher and more widely available.
- In Dengue forecasting in Mexico, coupling PDFM with TimesFM yielded a statistically significant 1-month forecast gain, improving accuracy in up to 72% of active transmission municipalities.
- For Postpartum depression (PPD) risk prediction in the US, PDFM provided a transferable gain in risk prediction (AUC +0.0020 in seen states; +0.0038 in unseen states).
- In Cholera emergence prediction in the DRC, PDFM showed significant relative gains, including +18.1% Precision@5 at 8 weeks.

## Why it matters
Software engineers and data practitioners in public health should care because PDFM allows them to plug in high-quality, pre-computed geospatial context directly into their existing ML models, drastically simplifying deployment and improving the timeliness of health insights.
