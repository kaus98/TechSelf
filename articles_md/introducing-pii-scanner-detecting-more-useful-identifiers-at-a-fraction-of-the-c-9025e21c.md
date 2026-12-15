---
title: "Introducing PII Scanner: Detecting More Useful Identifiers at a Fraction of the Cost"
source: "Cisco Blogs"
source_id: "cisco-blogs"
category: "company"
url: "https://blogs.cisco.com/ai/introducing-pii-scanner-detecting-more-useful-identifiers-at-a-fraction-of-the-cost"
author: "Andy Hsu, Konstantin Berlin"
published: "2026-12-11"
fetched_at: "2026-12-15T05:13:32+00:00"
tags: []
---

# Introducing PII Scanner: Detecting More Useful Identifiers at a Fraction of the Cost

_Original: https://blogs.cisco.com/ai/introducing-pii-scanner-detecting-more-useful-identifiers-at-a-fraction-of-the-cost_

Today we’re releasing [PII Scanner](https://huggingface.co/cisco-ai/pii-scanner), a small yet powerful open-weights model for detecting personal identifiers in text. This follows our recent [paper on arXiv](https://arxiv.org/abs/2610.22597) and [talk at CAMLIS 2026,](https://www.youtube.com/watch?v=rFRu98MZFTI) and we’ve also applied concepts from this work to develop the production guardrails in Cisco AI Defense.

There’s no shortage of PII detection models available today, and they largely cover the same common identifier categories such as phone numbers and IP addresses. However, when we evaluated popular releases for production use, we found that many of them fall short on real-world detection performance and deployment cost. In recent years, offerings in this space have moved toward larger and more complicated architectures, increasing the effort and resources needed to use them. And yet, take two models that both claim to support IP Address and you may find that one misses IPv6 addresses while the other doesn’t recognize IPs inside URLs. A category name alone doesn’t tell you these differences in advance, so users have to evaluate a model themselves to sufficiently understand its behavior. Increasing model complexity doesn’t fix the underlying problem: many models are still trained on just one or a few synthetic datasets which limits how well they perform outside of their training distribution.

In practice, applications vary in which occurrences of a category they need to catch, with differences across formats, contexts and languages. A model with broad contextual coverage of a category can therefore be widely useful, since applications can rely on it to cover the cases they care about today and also new ones if their needs change later. In addition, for users to be confident in a model, they need more detail on how it behaves than a list of category names. Evaluation then serves to sanity check behavior rather than to discover what it is. So when we set out to build a better PII detector, we specifically focused on defining broad detection criteria up front and then curating supervised data that teaches the model to follow them reliably.

## Broad definitions, diverse data

For each of 12 identifier categories, we wrote a constitution that spells out in detail what counts as a detection. The constitutions define each category broadly, and they’re international and multilingual by design. At the same time, they require context, so an identifier is flagged only when the surrounding text makes its category clear.

Because the definitions are explicit and published, you can see what the model is designed to detect in each category before you run it. They also let us use LLMs to label data at scale using these definitions as instructions, an approach we described in an [earlier post](https://blogs.cisco.com/ai/improving-labeling-consistency-with-detailed-constitutional-definitions-and-ai-driven-evaluation). That made it possible to combine over 70 diverse public datasets under the standards defined by the constitutions, producing one training set of about 1.12 million examples with a more consistent learning signal. To teach this signal under diverse contexts, the dataset incorporates a wide variety of synthetic PII data as well as benign distributions that guardrails commonly encounter in practice, including chatbot conversations, agent traces, and code.

[![](https://blogs.cisco.com/wp-content/plugins/a3-lazy-load/assets/images/lazy_placeholder.gif)](https://blogs.cisco.com/gcs/ciscoblogs/1/2026/12/0zZv6tIe-1_constitution.png)

## A tiny, single-pass model

With this unified training data, we found that a small, straightforward architecture performs very well. Our model is a 141M-parameter multilingual encoder that detects which categories are present and extracts the span of each identifier, all in a single pass.

[![](https://blogs.cisco.com/wp-content/plugins/a3-lazy-load/assets/images/lazy_placeholder.gif)](https://blogs.cisco.com/gcs/ciscoblogs/1/2026/12/uEg4l7NO-2_model_architecture.png)

We compared PII Scanner with three recent high-performing detectors licensed for commercial use: NVIDIA GLiNER-PII (445M parameters), Fastino GLiNER2-PII (307M), and OpenAI Privacy Filter (1.4B). To evaluate closer to real-world use, we set every model’s threshold to the same false-positive rate budget of 0.1% on real chat traffic. We then measured how many identifiers each one found on two public benchmarks, AI4Privacy Open PII Masking 500k and Nemotron-PII.

[![](https://blogs.cisco.com/wp-content/plugins/a3-lazy-load/assets/images/lazy_placeholder.gif)](https://blogs.cisco.com/gcs/ciscoblogs/1/2026/12/1d4K2bUL-3_recall_0.1pct_fpr-scaled.png)

PII Scanner had the highest recall in 11 of 14 comparisons under our labels, and in 9 of 14 under the benchmarks’ original labels. On AI4Privacy, its largest gains came from detecting additional contextually supported identifiers in every language. On Nemotron-PII, it added coverage of IP addresses embedded in URLs. These results show that our approach delivers the broad detection it was designed for.

## A lightweight prefilter for all your traffic

PII Scanner also performs detection with far fewer resources. It achieves 2–10× the throughput of the other three models and uses 94–97% less GPU memory.

[![](https://blogs.cisco.com/wp-content/plugins/a3-lazy-load/assets/images/lazy_placeholder.gif)](https://blogs.cisco.com/gcs/ciscoblogs/1/2026/12/4_efficiency-scaled.png)

This efficiency means it can screen large-scale traffic as a first-stage prefilter, leaving more expensive detection stages to run only on the inputs it flags. That makes it easier to build reliable privacy guardrails tailored to the detections your applications need.

## Open for you to use and adapt

The model from this research is now available on Hugging Face under the Apache 2.0 license, and it’s efficient enough to run even on CPU. Alongside the model, we’re releasing example constitutions that illustrate the detection criteria and a corpus of training examples with their unified labels. You can use the model as is, fine-tune it on your own data, or adapt a constitution to suit your needs.

The model loads with the Transformers library:

```
from transformers import AutoModel

model = AutoModel.from_pretrained("cisco-ai/pii-scanner", trust_remote_code=True)

# Thresholds are set per category; these values are placeholders.
cats = model.config.categories
global_thr = {c: 0.5 for c in cats} | {"EMAIL_ADDRESS": 0.8}
token_thr = {c: 0.5 for c in cats}

text = "You can reach me at jane.doe@example.com."
result = model.predict(text, global_threshold=global_thr, token_threshold=token_thr)
for span in result["spans"]: print(span["label"], span["text"])
```

To learn more, see the links below. The paper and talk cover the full method and evaluation.

- Model: huggingface.co/cisco-ai/pii-scanner
- Training dataset: huggingface.co/datasets/cisco-ai/pii-scanner-dataset
- Paper: Broad and Efficient PII Detection with Unified Labels
- CAMLIS 2026 talk: What Counts as PII? Constitutional Targets for Broad, Efficient Identifier Detection
