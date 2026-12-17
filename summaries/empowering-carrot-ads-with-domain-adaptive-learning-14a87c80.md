---
title: "Empowering Carrot Ads with Domain Adaptive Learning"
article: "empowering-carrot-ads-with-domain-adaptive-learning-14a87c80.md"
source: "Instacart Tech"
url: "https://tech.instacart.com/empowering-carrot-ads-with-domain-adaptive-learning-870730e6add5?source=rss----587883b5d2ee---4"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:03:46+00:00"
---

# Summary: Empowering Carrot Ads with Domain Adaptive Learning

## Summary
Carrot Ads, Instacart's retail media solution, faces a "cold start" problem when onboarding new retail partners due to limited historical interaction data. To solve this, they implemented a Domain Adaptive Learning approach, transferring knowledge from the data-rich Instacart Marketplace (source domain) to the new partner's site (target domain). This method allows for high-performing ad predictions even with small datasets, and it was found that the domain adaptive model outperforms models trained solely on the target domain. The outcome is the immediate launch of high-performing ad networks, eliminating the traditional data ramp-up period.

## Key points
- Carrot Ads is Instacart’s omnichannel retail media solution used to boost retailer revenue and improve customer experience.
- The core challenge is the 'cold start' problem when new partners lack sufficient interaction history for accurate Click-Through Rate (CTR) prediction.
- Domain Adaptive Learning transfers knowledge from the Instacart Marketplace (source) to the partner's site (target).
- The pCTR model architecture combines a wide model (for explicit feature interactions) and a deep MLP tower (for complex patterns).
- Adaptation occurs at two levels: Neural Network (reusing/fine-tuning embeddings and layers) and Training Data (aligning features and normalizing signals).
- Benefits include strong performance in low-data scenarios, improved performance in high-data scenarios, and reduced training time/costs.
- Feature trimming is used to balance performance and speed by pruning non-contributing inputs for real-time latency.
- The current process requires human-in-the-loop verification to prevent negative transfer, with an automated platform under development.

## Why it matters
Software engineers and data practitioners should care because this methodology provides a robust, scalable pattern for deploying high-performance ML models in new or sparse environments, directly addressing cold start issues.
