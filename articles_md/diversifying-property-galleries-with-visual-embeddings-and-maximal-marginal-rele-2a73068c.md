---
title: "Diversifying Property Galleries with Visual Embeddings and Maximal Marginal Relevance"
source: "Expedia Group Tech Blog"
source_id: "expedia-group-tech"
category: "company"
url: "https://medium.com/expedia-group-tech/diversifying-property-galleries-with-visual-embeddings-and-maximal-marginal-relevance-30496035dac0?source=rss----38998a53046f---4"
author: "Sara Iodice"
published: "2026-11-24"
fetched_at: "2026-12-15T06:04:38+00:00"
tags: []
---

# Diversifying Property Galleries with Visual Embeddings and Maximal Marginal Relevance

_Original: https://medium.com/expedia-group-tech/diversifying-property-galleries-with-visual-embeddings-and-maximal-marginal-relevance-30496035dac0?source=rss----38998a53046f---4_

[Data Science](https://medium.com/tag/data-science?source=post_page---header_tags--30496035dac0------------------------------------------)

[Computer Vision](https://medium.com/tag/computer-vision?source=post_page---header_tags--30496035dac0------------------------------------------)

[Recommender Systems](https://medium.com/tag/recommender-systems?source=post_page---header_tags--30496035dac0------------------------------------------)

[Diversity Ranking](https://medium.com/tag/diversity-ranking?source=post_page---header_tags--30496035dac0------------------------------------------)

[Representation Learning](https://medium.com/tag/representation-learning?source=post_page---header_tags--30496035dac0------------------------------------------)

## [Expedia Group Technology — Data](https://medium.com/expedia-group-tech/subpage/data)

## How scene-aware image embeddings help us show travelers more of a property and less of the same view

[Sara Iodice](https://medium.com/@iodice.sara?source=post_page---byline--30496035dac0------------------------------------------)

12 min read

·

Nov 24, 2026

--

Press enter or click to view image in full size

Aerial photo of Rome

## The diversification challenge

Content ranking systems are often constructed in a point-wise way, scoring each item independently for relevance. Producing a useful gallery, however, is a list-level problem: a traveler wants to see the bedroom, bathroom, view, and amenities — not only the highest-ranked photos of the same scene. At [Expedia Group](https://www.expediagroup.com)™, our relevance objective focuses on an image’s ability to support traveler progression from the Search Results Page (SRP) to the Property Details Page (PDP), but relevance alone does not prevent semantic repetition.

Our existing solution addresses this problem with handcrafted rules that distribute predefined image tags across the gallery. Although these rules introduce variety, they require ongoing maintenance, depend on complete and accurate metadata, and become difficult to scale as the taxonomy and business requirements evolve. They can determine whether two images share a tag, but not how visually or semantically different they are.

We considered several established diversification approaches. Determinantal Point Processes assign higher probabilities to diverse subsets but can require complex inference and make business constraints difficult to enforce. Submodular optimization [5] provides strong coverage but requires manually designed objectives, while cluster-based diversification [6] can miss the fine-grained, property-specific balance between relevance and diversity. End-to-end re-rankers [7] are powerful but require substantial labeled data and can add latency and reduce interpretability.

We therefore selected the Maximal Marginal Relevance (MMR) family of methods [1]: a low-latency, interpretable approach that incrementally balances each image’s relevance against its similarity to those already selected while allowing explicit business constraints. Recent industry research [4] also shows that MMR works best when its embeddings reflect human perceptions of similarity. When off-the-shelf OpenCLIP embeddings did not reliably distinguish travel-specific scenes, we improved the baseline with a lightweight scene-aware embedding. We validated the resulting approach using offline metrics, human preference, and an online A/B test before deploying it within our serving-latency constraints.

## The result at a glance

Figure 1 shows the effect on a representative property page. The control uses handcrafted categorical tags to distribute scenes, but those tags are not granular enough to measure how similar two images actually are. Several images can carry different or incomplete tags while still communicating essentially the same Niagara Falls view. As a result, each image is individually relevant, yet the gallery provides limited additional information across its positions.  
The scene-aware embeddings provide a more nuanced, continuous representation of visual and semantic similarity. MMR can therefore keep the defining waterfall view as the hero image while penalizing redundant candidates and using the remaining positions to show a bedroom, lobby, bathroom, and an additional contextual view. The variant is better not simply because the images look different, but because each position contributes complementary information that helps travelers understand both the property’s location and its interior spaces.

Press enter or click to view image in full size

Figure 1: A representative Expedia® property gallery before and after scene-  
aware MMR re-ranking. The variant preserves the most relevant view while  
improving scene coverage across the remaining positions

## Solution architecture and method

The production architecture combines three inputs: existing image-relevance scores, scene-aware visual embeddings, and business constraints. The Image Feature Store supplies these ranking inputs to the Image Ranking Service, where MMR produces the diversified order consumed by the Gallery Orchestrator. This design supports both cached default galleries and contextual rankings that respond to request-time filters.

### Production architecture and engineering optimization

The same ranking method supports two serving paths. Offline diversity reuses a cached default ranking and recomputes it only after a cache miss. Online diversity computes a fresh ranking for each request because the result depends on the current filters and request context.

**Offline diversity: cached default ranking.**The Image Ranking Service first checks whether a completed ranking is available in its response cache. As shown in Figure 2, following a cache miss, it retrieves the current ranking inputs from the Image Feature Store, applies MMR through the ranking module, caches the completed response, and returns the ordered images to the Gallery Orchestrator.

Press enter or click to view image in full size

Figure 2: Offline diversity serving flow with cached ranking responses

**Online diversity: contextual ranking.**For contextual requests, as  
illustrated in Figure 3, the Gallery Orchestrator retrieves the ranking inputs  
from the Image Feature Store and sends them to the Image Ranking Service together with the active filters and request context. The service computes a fresh MMR ranking and returns the result without using the ranking-response cache.

Press enter or click to view image in full size

Figure 3: Online diversity serving flow for contextual and filtered requests

To meet our serving constraints, we restricted the candidate set, compressed the scene-aware embeddings to 16 dimensions, and precomputed per-property similarity matrices in a distributed Spark batch job on CPU executors. Online MMR then operates on the stored matrix, while incremental similarity updates and explicit handling of missing embeddings keep request-time computation predictable. Appendix A describes these trade-offs in detail.

### Maximal Marginal Relevance with visual embeddings

Within the ranking service, MMR greedily balances relevance with redundancy. Let *S = (x1, . . . , xn)* be the candidate image set and *Aₜ ⊆ S* the images selected after step *t*. At each step, MMR selects the candidate image *xᵢ ∈ S \ Aₜ* that maximizes:

Press enter or click to view image in full size

Equation 1: MMR formula

Here, *reli*is the normalized relevance score *σij,*is the cosine similarity between scene-aware embeddings, and *πi* captures business penalties for undesirable image tags. The parameter *λ* controls the trade-off: *λ = 1* considers only relevance, while*λ = 0*considers only diversity. We selected *λ=0.55* and applied MMR to the top *K* positions before appending the remaining candidates in relevance order.

### Training a scene-aware visual embedding

We learned a lightweight projection network on top of frozen, precomputed 1024-dimensional OpenCLIP ViT-g-14 embeddings. Its purpose was to produce a compact 16-dimensional representation that distinguishes travel-specific scenes more reliably for MMR. The training data was derived from 31.6 million property images with scene labels and historical booking counts. To reduce class imbalance while prioritizing representative content, we selected up to 10,000 of the most-booked images per scene, consolidated overlapping categories into 27 scene classes, and created class-stratified training, validation, and test partitions. We trained the projection with weighted sparse softmax cross-entropy to predict these scene classes, then discarded the classifier and retained the projected representation for cosine-similarity computation.

## Evaluation

### Quantitative results

To systematically evaluate our new approach, we ran an offline benchmark  
against a dataset of 484 of the most-booked properties (each with 17 to 218  
candidate images), aiming to generate diverse output galleries of size *k = 10*. As a control, we used our legacy system: the relevancy model combined with handcrafted rules that forced varied scenes into the first five slots. Against this, we tested several MMR variants by tuning the *λ* parameter.  
**MMR parameter tuning.** We measured performance across average relevancy and three average similarity metrics (where a lower score means a more diverse gallery):

1. SIM: overall cosine similarity of our embeddings
2. SIM Desc: Jaccard similarity of one-hot encoded image descriptors
3. SIM Scen: Jaccard similarity of one-hot encoded property scenes

Press enter or click to view image in full size

Table 1: Performance of the MMR variants for k = 10

The results were compelling: when comparing the legacy Control to our  
Exploratory variant (λ = 0.55), we saw a consistent drop in overall embedding similarity (from 0.46 down to 0.41) while actually increasing the average relevancy of the gallery (from 0.60 up to 0.65).  
Crucially, looking at the Jaccard similarities (SIM Desc and SIM Scen) provides a clear picture of the trade-offs. The legacy Control system relied on explicit rules to forcefully diversify scenes, which artificially drove its SIM Scen. down to 0.16. However, forcing those scenes resulted in visually redundant images (SIM 0.46) and lower overall quality (Relevancy 0.60). In contrast, our Exploratory variant relaxed the rigid scene constraints (SIM Scen 0.34 and SIM Desc 0.39), allowing the model to select images that were much more visually distinct overall (SIM 0.41) and more relevant (0.65).  
By leaning entirely into diversity (Variant 4), we could push similarities  
across the board even lower, but at a severe cost to relevancy (0.47), supporting our choice of *λ = 0.55* as the best offline-metric trade-off among the tested settings.  
The galleries were finally showing distinct areas of the property rather than redundant visual features, without sacrificing the underlying quality of the images shown. This aligns closely with recent industry research [4] showing that applying MMR effectively to images requires representations aligned with human perception of similarity, not just raw visual features.  
Quantitative metrics (like average Jaccard similarity of scene tags) are helpful, but image galleries are highly subjective. To further evaluate the effectiveness of our approach, we ran a blind human evaluation via Label Studio.

**Limits of pure CLIP for scene diversity.**We also compared off-the-shelf CLIP embeddings with our scene-aware embeddings trained on the larger scene-labeled dataset.

Press enter or click to view image in full size

Table 2: Comparison of pure CLIP and scene-aware embeddings. Lower similarity indicates greater diversity

Although pure CLIP achieved higher relevancy, its substantially higher descriptor and scene similarities show that it produced less diverse galleries. Off-the-shelf CLIP embeddings capture broad visual similarity, but without domain-specific training they do not sufficiently encode the property-scene categories and image descriptors needed to diversify hotel galleries. Scene-aware training substantially improved both visual and semantic diversity while retaining strong relevancy.

**Human assessment.**We asked the annotators to assess the broad diversity of the galleries in terms of both image and scene content — specifically, whether the images looked visually distinct from each other and whether the scene categories were varied (e.g., bedroom, bathroom, living room, exterior, pool, lobby). To avoid implicit bias, our proposed MMR variant was shuffled against the legacy baseline (CLIP variants + rules).  
Across the assessments, the proposed 256-dimensional variant was preferred over the control (66% versus 21.5%). With 16-dimensional compression, the variant remained slightly preferred (44.5% versus 41.5%), but the margin narrowed substantially, suggesting that the efficiency gain came with some loss in perceived visual quality or diversity. The complete preference table is provided in Appendix B.

**Online evaluation.** We evaluated the proposed ranking approach through  
a qualified 50/50 A/B test. At the aggregate level, Net Purchaser Conversion for Lodging was inconclusive. However, the brand-level results were heterogeneous. Brand Expedia Group showed statistically significant positive movements in both lodging conversion and booking-form progression. One possible interpretation is that Brand Expedia Group travelers progressed more efficiently: conversion and booking-form visits increased despite fewer PDP visits and gallery opens. The diversified ranking may have communicated the property offering more effectively, reducing the need for exploratory interactions. The variation across brands may reflect differences in traveler preferences, browsing behavior, or the composition of the relevance model’s training data. Detailed Brand Expedia Group metrics are provided in Appendix B.

### Qualitative results

The gallery shown earlier illustrates the broader qualitative pattern: scene-aware MMR generally preserves a strong lead image while reducing semantic repetition and expanding coverage of useful property scenes. The effect is not uniformly better in every position; maximizing visual difference can occasionally promote a distinctive but less informative detail. This trade-off reinforces the need to retain relevance in the objective. Five complete gallery comparisons and their analysis are included in Appendix C.

## Conclusion and next steps

By pairing a compact scene-aware embedding with MMR — and engineering it for production latency — we replaced brittle tag rules with a tunable, visually grounded ranking. Offline metrics and human preference supported the approach; online results were mixed at aggregate level, with clearer gains for Brand Expedia Group.  
**Next steps:**

- Diagnose brand-level A/B differences and tune λ / constraints per brand.
- Improve the compression–perception trade-off (16D was efficient, but human preference narrowed).
- Strengthen cross-brand relevance signals and scale human evaluation along-side further online experiments.

## Appendix A: Engineering details

Computing a full pairwise similarity matrix from *N* embeddings of dimension *H* costs O*(N²H)*. Once that matrix is available, straightforward greedy selection of *K* images costs *O(K²N)*; maintaining each candidate’s maximum similarity to the selected set reduces this step to *O(KN).***Restricting candidate sets vs. dynamic filtering.** We restrict the  
candidate pool *N* to a smaller subset *M*, such as the top 50 images by relevance. Restricting it too aggressively, however, can leave too few candidates when users apply filters such as “pool” or “beachfront,” so filters must influence the initial subset while MMR adapts dynamically.  
**Precomputing distances vs. space complexity.** Precomputing the  
*M × M* similarity matrix per property removes the *O(M2H)* similarity computation from the request path. Online selection then costs *O(K2M)*directly or *O(KM)* when maximum similarities are maintained incrementally.  
**Dimensionality reduction.** Compressing the embeddings from 1024 to  
16 dimensions made precomputed matrices practical while preserving the offline metrics.  
**Offline batching and safe rollout.**We compute per-property matrices  
in a distributed Spark batch job running on CPU executors. We initially deployed the new cache lookups and MMR logic through shadow traffic so that they ran alongside the live system without blocking requests.  
**Missing embeddings.** Images missing embeddings receive a neutral 0.0  
similarity array and a −200 penalty. This prevents them from appearing maximally diverse and moves them to the end of the gallery without changing the candidate set.

## Appendix B: Supporting evaluation results

Press enter or click to view image in full size

Table 3: Human preference results with and without embedding compression

Press enter or click to view image in full size

Table 4: Brand Expedia Group traveler-journey metrics from the online experiments

## Appendix C: Extended qualitative results

Across the five properties in Table 5, the clearest improvements appear in Examples 1, 3, and 5. The variant adds broader coverage of dining, pool, guest-room, nightlife, city, and lobby scenes while generally preserving a strong lead image.  
Examples 2 and 4 show that the effect is not uniformly better in every position. The variant occasionally repeats a useful scene or promotes a visually distinctive but less informative detail. These examples illustrate why the objective must retain a relevance component rather than maximizing visual difference alone.

Press enter or click to view image in full size

Table 5: Example top-5 galleries: Legacy Control vs. proposed MMR variant

## Appendix D: Ablation study

**Dimensionality reduction.**To validate dimensionality reduction for efficient deployment, we validate its effect on our quantitative diversity metrics (at k = 5). It can be noticed that it does not impact the metrics up to dimensionality 16, with only a marginal drop.

Press enter or click to view image in full size

Table 6: Impact of embedding dimensionality on diversity and relevancy at  
k = 5

As the table shows, compressing all the way down to 16D performed similarly to the uncompressed 256D embeddings on the offline visual and semantic diversity metrics while keeping relevancy stable. Compressing further to 8D caused the similarity metrics (specifically SIM Desc and SIM Scen) to degrade, identifying 16D as the best offline-metric trade-off among the tested dimensions.

**Why pure CLIP fell short.** To compute *σij* , we initially tested off-the-shelf  
CLIP models [3]. However, quantitative benchmarks and visual inspections revealed a critical limitation: pure CLIP embeddings didn’t capture the specific semantic scene diversity, e.g., distinguishing a kitchen from a living room we cared about in the travel domain.  
These images in figure 4 perfectly illustrate the problem. These are cases  
where the pure-CLIP MMR variant — although mathematically showing a good balance of relevance and diversity in the vector space — fails to display diverse images in the *semantic* sense that travelers care about. It misses distinct scene categories and architectural descriptors, demonstrating exactly why relying solely on raw visual features falls short for property galleries.

**Scene vs caption.** We then attempted to fine-tune CLIP on hotel image  
captions. While this slightly improved performance, we quickly found that the granularity was too fine. A model tuned on free-text captions learns to differentiate minute details (like a blue pillow vs. a red pillow) rather than the broad, room-level semantic differences (bedroom vs. bathroom) needed for a well-rounded property gallery.

Press enter or click to view image in full size

Table 7: Results for zero-shot CLIP and CLIP fine-tuned on scene captions and  
scene labels

Figure 4: Examples where pure CLIP (left) underperforms the legacy baseline  
(right). CLIP’s features do not capture the travel-specific scene structure of  
property imagery, so the ranking misses the semantic diversity travelers need

## Acknowledgments

I’d like to thank Kyle Jarvis for proposing this topic and providing guidance  
on the Image Ranking architecture. I’d also like to thank my team members, Abhishek Tiwari, Giorgio Mondauto, Ioannis Antoniadis, Marc Taboga, Marian Andrecki, and Srinivas Billa, for their thoughtful reviews and valuable feedback.

## References and further reading

1. Maximal Marginal Relevance (MMR): Carbonell, J., and Goldstein,J. (1998). The Use of MMR, Diversity-Based Reranking for ReorderingDocuments and Producing Summaries. https://dl.acm.org/doi/10.1145/290941.291025 ACM SIGIR.
2. Determinantal Point Processes (DPP): Kulesza, A., and Taskar, B.(2012). Determinantal Point Processes for Machine Learning. Foundations and Trends in Machine Learning.https://arxiv.org/abs/1207.6083
3. CLIP: Radford, A., et al. (2021). Learning Transferable Visual ModelsFrom Natural Language Supervision.https://arxiv.org/abs/2103.00020
4. PATHS (Perception-Aligned Diversity): Srinivasan, H., et al. (2024).Generalized People Diversity: Learning a Human Perception-Aligned Diversity Representation for People Images. https://arxiv.org/abs/2401.14322.
5. Submodular Optimization: Kaushal, V., Ramakrishnan, G., and Iyer,R. (2022). Submodlib: A Submodular Optimization Library. https://arxiv.org/abs/2202.10680.
6. Cluster-Based Diversification: van Leuken, R. H., Garcia Pueyo, L.,Olivares, X., and van Zwol, R. (2009). Visual Diversification of ImageSearch Results. Proceedings of WWW 2009. https://doi.org/10.1145/1526709.1526756
7. End-to-End ML Re-rankers: Yang, Y., et al. (2026). UniRank:End-to-End Domain-Specific Reranking of Hybrid Text-Image Candidates. https://arxiv.org/abs/2603.29897.
8. Florence: Yuan, L., et al. (2021). Florence: A New Foundation Modelfor Computer Vision. https://arxiv.org/abs/2111.11432
