---
title: "Seeing beyond BMI: Estimating cardiometabolic risk with smartphone imagery"
article: "seeing-beyond-bmi-estimating-cardiometabolic-risk-with-smartphone-imagery-eb9205c6.md"
source: "Google Research Blog"
url: "https://research.google/blog/seeing-beyond-bmi-estimating-cardiometabolic-risk-with-smartphone-imagery/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:38:42+00:00"
---

# Summary: Seeing beyond BMI: Estimating cardiometabolic risk with smartphone imagery

## Summary
PhotoScan, a deep learning approach, demonstrates the feasibility of estimating body composition from standard smartphone photos to predict insulin resistance with accuracy comparable to DXA scans in a clinical setting. The model was pre-trained on over 35,000 UK Biobank records and fine-tuned on 677 adults, achieving strong agreement across body fat percentage (BF%), A/G ratio, and V/S ratio. This approach significantly improves insulin resistance classification accuracy (AUROC of 0.760, NRI of 0.593) when combined with demographics, rivaling the gold-standard DXA data.

## Key points
- PhotoScan estimates 3D body composition metrics (BF%, A/G ratio, V/S ratio) directly from 2D smartphone photos.
- The framework was built in three phases: Pre-training (UK Biobank, N=35,323), Fine-tuning (PhotoBIA cohort, N=677), and Validation (MetabolicMosaic cohort, N=132).
- PhotoScan achieved a Mean Absolute Error (MAE) of 2.13 for BF% in the independent validation cohort, outperforming BIA's MAE of 2.91.
- The combination of demographics + PhotoScan achieved an AUROC of 0.760 and NRI of 0.593 for insulin resistance classification.
- This performance is near that of the clinical gold standard (DXA), which achieved AUROC of 0.773 and NRI of 0.748.
- PhotoScan provides granular metrics (A/G and V/S ratios) that BIA sensors alone cannot capture.

## Why it matters
Software engineers and data practitioners should care because PhotoScan offers a scalable, non-invasive alternative to expensive DXA scans for clinical risk assessment. This allows for the integration of high-fidelity body composition data into everyday mobile health applications.
