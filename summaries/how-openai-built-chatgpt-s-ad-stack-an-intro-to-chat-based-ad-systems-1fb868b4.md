---
title: "How OpenAI Built ChatGPT’s Ad Stack: An Intro to Chat-Based Ad Systems"
article: "how-openai-built-chatgpt-s-ad-stack-an-intro-to-chat-based-ad-systems-1fb868b4.md"
source: "ByteByteGo (System Design Newsletter)"
url: "https://blog.bytebytego.com/p/how-openai-built-chatgpts-ad-stack"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:26:08+00:00"
---

# Summary: How OpenAI Built ChatGPT’s Ad Stack: An Intro to Chat-Based Ad Systems

## Summary
OpenAI developed a novel ad system for ChatGPT because, unlike traditional search ads, there isn't a single clear moment to display ads in a chat-based interaction; intent develops over multiple turns. This system utilizes a post-trained LLM to manage the entire ad pipeline, moving beyond simple query-to-ad mapping. The outcome is a highly functional, reliable, and fast ad stack that has already driven ChatGPT past a \$1 billion annualized revenue run rate with over 100,000 advertisers.

## Key points
- Traditional ad systems react to a single event (e.g., a search), whereas ChatGPT's system tracks intent across many conversational turns.
- The ad pipeline is run by a post-trained LLM, which manages the process from initial query to final ad selection.
- The traditional ad flow involves four main steps: Query Normalization, Query Rewriting/Keyword Matching, Retrieval/Filtering, and Ranking.
- Query rewriting can be achieved via synonym lists, learning from query logs, or using ML models (like embedding similarity).
- Retrieval often uses an inverted index and embeddings to build a broad pool of candidate ads.
- Ranking balances user value (predicted CTR) and advertiser value (bid), often calculating expected value per impression.

## Why it matters
Software engineers and data practitioners should care because this architecture provides a blueprint for designing complex, context-aware ad systems for any conversational AI or chat-based product. It demonstrates how LLMs can be integrated deeply into the core decision-making loop of a high-scale ad stack.
