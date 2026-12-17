---
title: "Embracing the future of search relevance"
source: "Elastic Blog"
source_id: "elastic-blog"
category: "company"
url: "https://www.elastic.co/blog/embracing-the-future-of-search-relevance"
author: ["Isaac Levin"]
published: "2022-04-21"
fetched_at: "2026-12-16T10:33:26+00:00"
tags: []
---

# Embracing the future of search relevance

_Original: https://www.elastic.co/blog/embracing-the-future-of-search-relevance_

By

[Isaac Levin](https://www.elastic.co/blog/author/isaac-levin)

April 21, 2022

![](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blte1ce554ae4dc0ea7/62472c651da0ac09296dd9dc/illustration-search-results-2-608x420.png)

When looking for new opportunities to innovate and compete, companies today need to look no further than search, which has come a long way from the search bar of old. Whether you’re enabling search across integrations your business relies on or building a state-of-the-art website experience, search is on the critical path to research and discovery.

The canonical search bar in mobile apps and websites is only the first step in the journey though. Additional value gets added when intelligent, robust solutions come together to build visually engaging customer experiences.

With the [release of Elastic 8.0](https://www.elastic.co/blog/whats-new-elastic-8-0-0), we lowered the barrier of entry for teams to build intelligent [search relevance](https://www.elastic.co/enterprise-search/ecommerce). This release brings more machine learning (ML) capabilities into the core of [Elastic's platform](https://www.elastic.co/elasticsearch), enabling natural language processing (NLP) applications such as sentiment analysis, entity recognition, and text classification in Elasticsearch. These technologies will empower teams to build complex ML-enabled experiences with significantly less time and effort, and it opens up limitless possibilities for how relevance can be used.

## Machine learning in a nutshell

For folks that have experience in the ML space, the ability to build context around a piece of information is essential in ensuring NLP models are trained accurately and the correct information is retrieved for a particular event. Consider an example where you want to compare two phrases:

- I need to do my homework before I go to school.
- I need to go to school before I do my homework.

These sentences have different contextual meanings, but if you were to compare them using a keyword representation, they are perfect matches. But, a person would not make the same conclusion!

Context holds back search accuracy, especially as datasets evolve. To build contextual relevance and improve accuracy, Elastic uses dense vectors (a multidimensional array of strings). Multidimensional vectors have been present since Elastic 7.3, but teams had to build the models to power these vectors outside Elastic. That’s no longer the case. With Elastic 8.0 users can add [NLP models](https://www.elastic.co/guide/en/machine-learning/current/ml-nlp-deploy-models.html) from notable community repositories, as well as machine learning models from [PyTorch](https://www.elastic.co/blog/introduction-to-nlp-with-pytorch-models), making it easier to integrate these models into applications that are already powered by Elastic, without any complex configurations. Because all of the work now happens in Elasticsearch, processing is hyper-efficient and no longer requires additional integrations.

## A new frontier in customer experience

These advances will let teams build even more sophisticated search. Consider this ecommerce example. You have a typical search experience that customers find satisfactory. Then one day, with the help of your engineering team you launch visual search that lets customers provide an image of a product they want and, in return, they get a list of results.

![Video thumbnail](https://play.vidyard.com/XusQ7e24fmtpUG9RxL3qvH.jpg)

This provides a superior customer experience because now they have another mode for conducting contextual searches and easily locating the product they want. With the latest version of Elastic, teams can bring their own NLP models or use third-party ones in Elasticsearch to enable these experiences.

#### A search toolkit for the AI era

The Elasticsearch Relevance Engine (ESRE) gives developers the tools they need to build AI-powered search apps.

[Build Generative AI Search Engines and Applications](https://www.elastic.co/enterprise-search/generative-ai)

## Upgrades in performance, too

When innovations were made in Lucene, the open-source search library that Elasticsearch is built on, they also enabled [approximate nearest neighbor (ANN) search](http://www.elastic.co/blog/introducing-approximate-nearest-neighbor-search-in-elasticsearch-8-0). Elastic worked closely with maintainers of Lucene to bring this to reality. ANN are algorithms that balance efficiency, accuracy, and the algorithm that is used by Elasticsearch, called Hierarchical Navigable Small World graphs (HNSW). This algorithm has similar vectors close to each other, providing strong search performance. This means that as your data scales and becomes more dynamic, your search experience stays performant for users.

ANN automatically groups related words together, reducing the necessity of creating and maintaining vast synonym sets for your use case. This lets users ask questions in their own language and still get one single, correct answer instantly.

![Embracing the future of search](https://static-www.elastic.co/v3/assets/bltefdd0b53724fa2ce/blt70a25f0e30460118/626041332e17474fc7b95cc4/elastic-enterprise-search.gif)

## Get started

Elastic continues to invest in tools that make it easy for our customers to create extraordinary search solutions, whether they are for web, mobile, or a backend service. With the machine learning advancements in Elastic 8.0, customers have even better tools that will give them competitive advantages. We can’t wait to see the inspiring things you build with Elastic solutions.

Get started today with a [free trial on Elastic Cloud](http://cloud.elastic.co/registration) in just a few clicks. Want to learn more about these advancements and how they can be applied to create a better customer experience? Check out our [2022 Enterprise Search trend: Machine learning-powered relevance](https://www.elastic.co/virtual-events/2022-enterprise-search-trend) webinar.
