---
title: "Building AI Search on Heroku"
source: "Heroku Blog"
source_id: "heroku-blog"
category: "company"
url: "https://www.heroku.com/blog/building-ai-search-on-heroku/"
author: "Anush DSouza"
published: "2026-01-29"
fetched_at: "2026-12-16T10:33:34+00:00"
tags: []
---

# Building AI Search on Heroku

_Original: https://www.heroku.com/blog/building-ai-search-on-heroku/_

[![Anush DSouza](https://secure.gravatar.com/avatar/2e629b2dfd0cbed697d68919b7b44042c6bdf9539fdc9cc318dfcf7218fe3b3f?s=50&d=mm&r=g)](https://www.heroku.com/blog/author/anush-dsouza/)

Posted By [Anush DSouza](https://www.heroku.com/blog/author/anush-dsouza/)

- Last Updated: January 29, 2026

If you’ve built a RAG (Retrieval Augmented Generation) system, you’ve probably hit this wall: your vector search returns 20 documents that are semantically similar to the query, but half of them don’t actually answer it.

A user asks “how do I handle authentication errors?” and gets back documentation about authentication, errors, and error handling in embedding space, but only one or two are actually useful.

This is the gap between demo and production. Most tutorials stop at vector search. This reference architecture shows what comes next. This [AI Search reference app](https://github.com/heroku-examples/heroku-rag-chatbot) shows you how to build a production grade enterprise AI search using [Heroku Managed Inference and Agents](https://elements.heroku.com/addons/heroku-inference).

![A dashboard interface showing indexing settings, data sources, and a chatbot widget for Heroku AI Search.](https://www.heroku.com/wp-content/uploads/2026/01/1-heroku-ai-search-reference-app.png)

## Why two-stage retrieval

Vector embeddings are coordinates in high dimensional space. Documents close together share semantic meaning. Semantic proximity is a false proxy for accuracy; a document can be ‘close’ in vector space but fail to provide a factual answer. You need a **second stage** where a **reranking model** scores each one against the actual query. It asks: *“Does this document answer this question?”* rather than *“Is this document about similar things?”*

The difference in result quality is significant. This reference implementation shows how to wire it up and how to make it optional when latency matters more than precision.

## Architecture overview

The system consists of two primary pipelines:

1. Indexing pipeline: URL → Crawl → Chunk → Embed → pgvector
2. Query pipeline: Question → Embed → Vector Search → Rerank → Claude → Answer

### Heroku services

| Component | Service | Role |
|---|---|---|
| Embeddings | Heroku Managed Inference and Agents | Converts text to vectors (Cohere Embed Multilingual) |
| Reranking | Heroku Managed Inference and Agents | Scores query document relevance (Cohere Rerank 3.5) |
| Generation | Heroku Managed Inference and Agents | Produces answers from context (Claude 3.5 Sonnet) |
| Storage | Heroku Postgres + pgvector | Stores vectors, runs similarity queries |

### Streamlining the stack: Unified provider setup

```javascript
const heroku = createHerokuAI({  
  chatApiKey: process.env.HEROKU_INFERENCE_TEAL_KEY,  
  embeddingsApiKey: process.env.HEROKU_INFERENCE_GRAY_KEY,  
  rerankingApiKey: process.env.HEROKU_INFERENCE_BLUE_KEY,  
});
```

## Indexing: Getting documents in

### Crawling real-world sites

Documentation sites are messy. Naive scraping often extracts more navigation links than actual content. The crawler uses a simple heuristic to detect junk:

```typescript
function isLikelyJunkContent(content: string, htmlLength: number): boolean {  
  // If HTML is huge but text is tiny, it's likely boilerplate  
  if (htmlLength > 100000 && content.length < htmlLength * 0.05) return true; const navPatterns = ['sign in', 'login', 'menu', 'pricing']; // If the start of the doc is stuffed with nav links return navPatterns.filter(p => content.slice(0, 500).includes(p)).length >= 4;  
}
```

![Screenshot of a web dashboard with sections for pipeline selection, index documentation settings, chatbot widget, data sources, indexed sources, and API reference on a dark interface.](https://www.heroku.com/wp-content/uploads/2026/01/2-heroku-ai-search-reference-app-data-sources.png)

### Chunking at natural boundaries

Documents are split into 1000 character chunks with 200 characters of overlap. To avoid losing meaning, we prioritize splitting at paragraph or sentence breaks.

### Batch storage with pgvector

The unnest function allows inserting hundreds of chunks in a single SQL query:

```sql
  INSERT INTO chunks (pipeline_id, url, title, content, embedding)  
  SELECT   
    ${pipelineId}::uuid,   
    unnest(${urls}::text[]),  
    unnest(${titles}::text[]),   
    unnest(${contents}::text[]),  
    unnest(${embeddings}::vector[])
```

## Retrieval: The two-stage pattern

### Stage 1: Vector search

Retrieve the top 20 chunks by cosine similarity. This is fast and scales well in Postgres.

```sql
  SELECT content, 1 - (embedding <=> ${vector}::vector) as similarity
  FROM chunks
  ORDER BY embedding <=> ${vector}::vector
  LIMIT 20
```

### Stage 2: Semantic reranking

Pass those 20 candidates to a reranking model. Rerankers use a **cross encoder architecture**, processing the query and document together to score relevance accurately.

```javascript
const reranked = await rerankModel.doRerank({  
  query,  
  documents: { type: "text", values: chunks.map(c => c.content) },  
  topN: 5  
});
```

![A dark-themed interface displays information about Heroku AI, outlining its main components and features, with a sidebar, sources, and related content sections visible.](https://www.heroku.com/wp-content/uploads/2026/01/3-heroku-ai-search-reference-app-chat.png)

## Streaming: Responsive UX

RAG involves multiple steps (Embed → Search → Rerank → Generate). To prevent a “blank screen,” use **Server Sent Events (SSE)** to stream progress:

```javascript
send("step", { step: "embedding" });
send("step", { step: "searching" });
send("step", { step: "reranking" });
send("sources", { sources }); // Show sources while LLM generates

for await (const chunk of streamRAGResponse(message, context)) {
  send("text", { content: chunk });
}
```

## Conclusion: Deploy the reference app

Moving from a demo to a production grade RAG system requires bridging the gap between similarity and relevance. This architecture provides a battle tested foundation using [Heroku Managed Inference and Agents](https://elements.heroku.com/addons/heroku-inference) and [pgvector](https://www.heroku.com/ai/pgvector-for-heroku-postgres/) to ensure your search results actually answer user questions. Deploy the [reference chatbot](https://github.com/heroku-examples/heroku-rag-chatbot) today to see how two-stage retrieval transforms your documentation search.

- Originally Published:  January 29, 2026
- [AI](https://www.heroku.com/blog/tag/ai/)[Heroku AI](https://www.heroku.com/blog/tag/heroku-ai/)[Managed Inference and Agents](https://www.heroku.com/blog/tag/managed-inference-and-agents/)

## Ready to Get Started?

Stay focused on building great data-driven applications and let Heroku tackle the rest.

[Talk to A Heroku Rep](https://www.heroku.com/contact/) [Sign Up Now](https://signup.heroku.com/)

###### More from the Author

[![](https://secure.gravatar.com/avatar/2e629b2dfd0cbed697d68919b7b44042c6bdf9539fdc9cc318dfcf7218fe3b3f?s=70&d=mm&r=g)](https://www.heroku.com/blog/author/anush-dsouza/)

[Anush DSouza](https://www.heroku.com/blog/author/anush-dsouza/)

Senior Product Manager at Heroku

Heroku Staff

---

- Whats New in Heroku AI: New Models and a Flexible Standard Plan
- Code Execution Sandbox for Agents on Heroku
- Optimize Search Precision with Reranking on Heroku AI

Browse the archives for [Engineering](https://www.heroku.com/blog/category/engineering/) or [all blogs](https://www.heroku.com/blog/). Subscribe to the RSS feed for [Engineering](https://www.heroku.com/blog/category/engineering/feed/) or [all blogs](https://www.heroku.com/blog/feed/).
