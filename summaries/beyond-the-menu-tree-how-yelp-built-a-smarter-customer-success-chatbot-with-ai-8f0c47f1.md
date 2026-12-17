---
title: "Beyond the Menu Tree: How Yelp Built a Smarter Customer Success Chatbot with AI"
article: "beyond-the-menu-tree-how-yelp-built-a-smarter-customer-success-chatbot-with-ai-8f0c47f1.md"
source: "Yelp Engineering Blog"
url: "https://engineeringblog.yelp.com/2026/05/beyond-menu-tree.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:34:55+00:00"
---

# Summary: Beyond the Menu Tree: How Yelp Built a Smarter Customer Success Chatbot with AI

## Summary
Yelp transitioned from a rigid, menu-tree-based Customer Success (CS) Chatbot to a dynamic, AI-powered system utilizing Retrieval Augmented Generation (RAG). This new system routes diverse user queries into five specialized workflows, significantly improving accuracy and contextuality. The RAG pipeline grounds LLM responses in an internal knowledge base of approximately 370 Support Center articles, achieving an impressive ~94% recall@5 on evaluation. The outcome of this transition was a doubling of the chatbot resolution rate based on A/B testing.

## Key points
- The legacy chatbot relied on a static 2-step menu tree or fixed phrase matching, limiting query handling.
- The new system uses a RAG pipeline to connect an LLM to Yelp's internal knowledge base.
- Queries are routed into five specialized workflows: Question/Answering (QA), Billing, Refund, Cancel, and Review.
- The QA workflow retrieves top-matching articles from a vectorstore built on ~370 Support Center articles.
- The vectorstore is constructed using metadata (title, summary, top headers) treated as separate, individually embedded text inputs.
- The system uses `Text-embedding-ada-002` to create 1536-dimension unit vectors and leverages FAISS search for fast retrieval.
- A daily batch job updates the knowledge base by fetching, processing, and loading the latest articles into memory from AWS S3.
- A dedicated validation process counters LLM hallucination, ensuring retrieved hyperlinks are valid and originate from the source articles.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a robust, production-ready pattern for building intelligent agents using RAG, specifically highlighting the benefits of metadata-centric vectorization over simple chunking.
