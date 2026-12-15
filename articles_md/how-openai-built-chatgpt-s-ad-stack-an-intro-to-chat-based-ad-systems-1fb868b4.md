---
title: "How OpenAI Built ChatGPT’s Ad Stack: An Intro to Chat-Based Ad Systems"
source: "ByteByteGo (System Design Newsletter)"
source_id: "bytebytego-blog"
category: "system-design"
url: "https://blog.bytebytego.com/p/how-openai-built-chatgpts-ad-stack"
author: "ByteByteGo"
published: "2026-12-14"
fetched_at: "2026-12-15T11:03:15+00:00"
tags: []
---

# How OpenAI Built ChatGPT’s Ad Stack: An Intro to Chat-Based Ad Systems

_Original: https://blog.bytebytego.com/p/how-openai-built-chatgpts-ad-stack_

![ByteByteGo's avatar](https://substackcdn.com/image/fetch/$s_!U1Ej!,w_36,h_36,c_fill,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc9941c68-e5b7-4b93-be75-df7cc4ffef02_504x540.png)

[ByteByteGo](https://substack.com/@bytebytego399569)

Dec 14, 2026

## [Ship internal apps securely (Sponsored)](https://go.bytebytego.com/workos_121426CTA)

![](https://substackcdn.com/image/fetch/$s_!Y7lb!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F786217f7-02b6-4ea7-a727-866b75781b83_1920x1080.png)

An engineer builds a deployment dashboard in Cursor to track releases across services. It works with sample data. Before the team can use it, the app needs company sign-in, access controls, and a connection to GitHub.

Deploy it on [WorkOS Atlas](https://go.bytebytego.com/workos_121426atlas) and every app gets SSO and access controls from the first deploy. And that goes beyond the login screen. IT can connect GitHub once and reuse that connection across internal apps. Builders can pull in live release data without embedding API keys in their code, and admins can review activity in the audit log.

[Request early access](https://go.bytebytego.com/workos_121426CTA)

---

In February 2026, OpenAI started showing ads in ChatGPT [1]. Less than 200 days after launch, ChatGPT Ads passed [$1 billion in annualized revenue run rate](https://openai.com/index/expanding-access-to-ai-with-chatgpt-ads/), and [more than 100,000 advertisers](https://openai.com/index/building-chatgpt-ad-stack/?utm_source=chatgpt.com) have now run ads on it [2].

Traditional ad systems usually wait for a clear signal, such as a search or a page view, and then show ads relevant to that event. In chatbots, this is different. There is no particular moment to show ads. Instead, intent takes shape over many turns. Sometimes, the right moment to even show ads never arrives.

OpenAI built a new kind of ad system for chatbots from scratch. To understand the design, we spoke with [Ritendra Datta](https://www.linkedin.com/in/ritendradatta/) and [Karthik Gopalratnam](https://www.linkedin.com/in/karthik-gopalratnam/), Members of Technical Staff at OpenAI, who worked on the system and wrote OpenAI’s engineering post about it. Both worked on search ads at Google before joining OpenAI. Thanks to Ritendra and Karthik for walking us through their work.

In this article, you’ll learn:

- How a traditional ad system turns one query into a few ads
- How ChatGPT’s ad system works, and how a post-trained LLM runs the ad pipeline
- How OpenAI keeps its ad system reliable and fast
- Where chat-based ads may go next

![](https://substackcdn.com/image/fetch/$s_!iNmD!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8991fc2e-784e-4aec-9f85-9e56926de86d_1769x2048.png)

How OpenAI Built ChatGPT’s Ad Stack (High-Level)

## How a Traditional Ad System Works

An ad system is responsible for showing relevant ads to users based on how the user is engaging with the platform. The system picks an ad that is useful to the person and worth paying for to the advertiser. The best-known example is search ads, the sponsored results you see on Google, Bing, or Amazon’s shopping search. Advertisers set them up in campaigns. Each campaign holds the ads (called creatives), the keywords to bid on, the targeting, the bid (the most it will pay per click), and the available budget.

In this classic setup, advertisers bid on keywords instead of the exact queries users type. For example, an advertiser may bid on “hiking boots,” while users type “hiking boots,” “best waterproof boots for hiking,” or “trail shoes for rain.”

![](https://substackcdn.com/image/fetch/$s_!SSl_!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8f14ab94-f212-4628-96d6-dfdd1988662d_2048x766.png)

Different queries can map to one keyword

When the user provides a query, the system first matches it to relevant keywords, and then finds relevant ads, ranks them, and shows the most useful ones to the user.

## Finding the ad: from search to auction

In a large system, there may be millions of ads. Being able to quickly narrow them down to a few relevant ads is challenging. This is often done in a sequence of steps.

Suppose you search for “waterproof hiking shoes” on your phone in Seattle. This query, plus context such as your location, language, and device, forms the request the ad system receives. The system starts from this context, normalizes the query, rewrites it to match keywords, retrieves ads, filters and ranks them, and finally runs the auction. Let’s go over each step in more detail.

![](https://substackcdn.com/image/fetch/$s_!2Rov!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F82b855fb-fd2a-4233-9f76-22544a7079f5_2048x1133.png)

The steps of a traditional search ad system

**Step 1: Normalize the query.** People type in different ways, often not consistent with each other. The first step turns each raw query into a clean, standard form by performing steps like lowercasing, correcting spelling, splitting or joining words, and reducing words to a base form. For example, “Waterproof Hiking SHOES” becomes “waterproof hiking shoe.” Languages written without spaces, such as Chinese, also need segmentation, which splits the query into words before anything else can happen.

![](https://substackcdn.com/image/fetch/$s_!xbB7!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F218699a5-e467-4722-a64e-3518562b02e5_2048x725.png)

Normalizing a raw query

**Step 2: Rewrite the query and match keywords.** Keyword matching is what makes search ads different from web search. Each keyword an advertiser buys comes with a match type that sets how loosely it may match. Exact match requires a query with the same meaning as the keyword. Phrase match requires a query that includes the keyword’s meaning, perhaps with extra words. Broad match allows any related query. For example, if an advertiser bids on “hiking boots,” their ad may appear for “waterproof hiking shoes” with broad match.

![](https://substackcdn.com/image/fetch/$s_!SNvf!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fbb2d7a24-d901-491b-bee4-13c80dcf753d_2048x984.png)

Exact, phrase, and broad match

In this step, the ad system rewrites the query into other forms with the same intent. For example, “waterproof hiking shoe” might be rewritten as “hiking boots,” “trail shoes,” and “waterproof boots.” This rewriting step can be implemented in a few different ways. A simple approach is to use a synonym list, which pairs words and phrases that mean the same thing, such as “trail shoes” and “hiking shoes.”

![](https://substackcdn.com/image/fetch/$s_!ZXcF!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fdd308946-7508-46a8-a048-7730823dab96_2048x1030.png)

Three ways to rewrite a query

A second approach learns rewrites from query logs. If people who search “waterproof hiking shoes” and people who search “hiking boots” often click the same ads, the two queries probably share an intent.

![](https://substackcdn.com/image/fetch/$s_!obJJ!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F862a894a-dfba-4ce5-befb-27489a369dae_2048x1185.png)

Learning rewrites from query logs

Newer systems use ML models to handle rewrites more accurately. Some models are trained on pairs of queries and good rewrites, so they can generate new rewrites directly. Other models turn the query into an embedding and pick the keywords closest to the query.

![](https://substackcdn.com/image/fetch/$s_!791l!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F12aa7301-0c79-4758-b456-d2423607aa76_2048x1342.png)

Keywords with a similar meaning sit close to the query in embedding space

Regardless of the implementation, the output of this step is a few keywords that correspond to the user’s query. Next, these should be translated into relevant ads.

![](https://substackcdn.com/image/fetch/$s_!xKBS!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F5621d18f-5013-46a6-bf41-9188ed79651f_2048x919.png)

From one query to a few keywords

**Step 3: Retrieve and filter ads.** In this step, the system should find ads that match one of the keywords and bid on it. This is often done using an inverted index, which works like the index at the back of a book. For each keyword, it lists the ads bidding on it, so the system can quickly find only those instead of going through every ad. Many systems also retrieve by embeddings, so they can also find ads that are worded differently but mean the same thing. The goal at this step is recall, which means keeping most of the good candidate ads even if some irrelevant ads end up being in this list.

![](https://substackcdn.com/image/fetch/$s_!RAyr!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F7b661227-06bf-4d72-8546-3b30b628f2bc_2048x857.png)

An inverted index and embeddings together build a broad pool of candidates

Once a large pool of ads is retrieved, some eligibility filters are applied. They remove ads that cannot run right now. For example, this step may filter out ads meant for another country or language.

![](https://substackcdn.com/image/fetch/$s_!uCiC!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2168e306-d8ea-4ac2-85ac-7be4eab51d2f_2048x1104.png)

Filters remove ads that cannot run for this user right now

By the end of this step, the system has a list of candidate ads that are likely relevant to the query and eligible to be shown to the user. But they are not all equally relevant. Some are more relevant than others.

**Step 4: Rank by balancing user value and advertiser value.** The goal of this step is to rank the candidates by how valuable each one is, where bids and pCTR are important signals. Companies use various signals for this, such as the chance that the user clicks the ad or buys the product.

This is often done by training machine learning models that can predict these scores. For example, given the context and a certain ad, the model predicts pCTR (predicted click-through rate), the probability of the user clicking this ad.

![](https://substackcdn.com/image/fetch/$s_!c2q8!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc8b40049-6e9e-4fdd-a583-d0a9e01fec40_2048x1423.png)

A model learns from past impressions to predict the chance of a click

The system can use this model to have a score for every single ad in the candidate list. Finally, to rank the ads, the system combines that prediction with the bid. Many search ads are paid per click, so the system ranks them by expected value per impression (one showing of the ad). Brand A bids $2.00 per click with a 3% pCTR, so an impression is worth $0.06. Brand B bids $1.00 with an 8% pCTR, so it is worth $0.08. Brand B ranks first with the lower bid, because people are more likely to click its ad.

![](https://substackcdn.com/image/fetch/$s_!UTId!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F720d67b1-1a2f-47af-8dc5-39493a1609e0_2048x639.png)

Ranking by balancing user and advertiser value

**Step 5: Run the auction.** In this final step, through an auction, the system picks the top-ranked ads to show in the few ad slots available on the page. By the end of this step, the system knows which ads to show and what each advertiser pays.

One constraint of traditional ad systems is that the flow is fixed and designed by engineers ahead of time. Karthik describes this kind of system as an execution graph, consisting of microservices for query rewriting, retrieval, ranking, scoring, budgeting, the auction, and display. If retrieval returns weak candidates, the pipeline usually cannot go back and write a better query, unless engineers hard-code that retry in advance.

![](https://substackcdn.com/image/fetch/$s_!VW1M!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F74ce5b38-639a-4666-b2ea-1fc2cbd0a177_2048x766.png)

A traditional ad system is a fixed execution graph

Another constraint is latency. An ad system must show ads within a fraction of a second for each request, so they’re ready when the page loads. To handle this tight latency budget, most designs follow multiple passes. First, a light model scores candidate ads, and then a heavier (and more accurate) model re-scores only the top few.

![](https://substackcdn.com/image/fetch/$s_!NqYR!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9eef9404-2fa8-47c9-b9f0-09be99d0d71f_2048x702.png)

Multi-pass ranking

## What changes inside a chat?

In chatbots, a lot of things are different, so the ad system has to be designed differently. Imagine the following chat in a session, where [brand] is a shoe brand:

![](https://substackcdn.com/image/fetch/$s_!xVVg!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F66be533b-137e-4d40-a59b-d1591bae4c86_2048x1539.png)

A sample chat about a Yosemite trip

There is no single message to understand the user’s commercial intent, so an ad system cannot react to each message on its own. If it reacts to the first message, it may show a hotel ad, which is not the user’s immediate concern. If it reacts only to the third message, it may miss the trip information.

![](https://substackcdn.com/image/fetch/$s_!NsdA!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F06735730-696f-48ba-bff7-ada44d19bfa6_2048x1100.png)

Commercial intent comes from combining turns

To work in a chat, an ad system has to meet two requirements:

1. Commercial intent builds over turns and keeps shifting. Some turns may not have a fitting moment for an ad. The system has to tell current intent from old context, spot hypothetical questions, and decide when, if ever, an ad would help.
2. The chatbot’s response must stay fast and unchanged. Selecting and showing ads must be a separate process that runs in parallel with the response and cannot change it. If the ad is not ready in time, the response is shown without it.

![](https://substackcdn.com/image/fetch/$s_!xN5L!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Faba3cefc-9651-4aa1-95ca-47f6ef867cad_2048x791.png)

Two requirements for ads in chat

To satisfy these requirements, OpenAI decided that a conversation needs a different kind of ad system, so it built one from scratch.

## How ChatGPT’s Ad System Works

ChatGPT’s ad system, although it is chat-based, still follows a similar pipeline to what we learned earlier. The system still needs to rewrite queries, retrieve candidate ads from a large pool of available ads, filter them, predict clicks, and run an auction. What changes is the workflow and system around it. The system needs to decide when to run each step based on the turns of the conversation.

Let’s go over each step, similar to what we did with traditional ad systems, to understand how the system goes from conversation to auction.

### Finding the ad: from conversation to auction

To meet the two requirements described earlier, ChatGPT’s ad system has three main components:

1. A stateful session. It keeps track of the conversation and what the ad system has learned from it, so the commercial intent can build up over turns.
2. A set of ad tools. These are tools that are needed to run an ad pipeline, for example, retrieval, relevance estimation, event predictions such as the chance of a click, eligibility, pacing and budgets, and auction and pricing.
3. A specialized LLM for ads. OpenAI post-trained an LLM for ads and calls it the orchestrator. It reads the session, decides whether there is a commercial need, and invokes ad-related tools when it needs them.

These three components form the ad stack, and they run on a separate path from ChatGPT’s answer generation. This way, the ad system cannot slow down or change the response, which is one of the main requirements of chat-based ad systems. When a turn is eligible for ads, ChatGPT sends the conversation to the ad system, and a session begins for that turn. Then, the orchestrator reads the session and calls tools until it has good candidate ads.

![](https://substackcdn.com/image/fetch/$s_!Jrd_!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc5eb3024-d960-466a-89cb-c9a2603a5424_2048x959.png)

ChatGPT’s ad stack: session, orchestrator, and ad tools

The orchestrator is the core of this design. It is a frontier model that the team post-trained specifically for ads, wrapped in an agentic loop. When the session starts, the agent reads the conversation and other context available, makes relevant tool calls, looks at the results (ads), and decides what to do next. For example, an LLM writes search queries, calls the retrieval and scoring tools, and reasons over the ads that come back. If they are weak, it tries again with a better query. This ability to go back and fix weak results, so the final ads are more valuable to users, is what traditional ad systems were missing.

Karthik describes this as turning the ad system’s execution graph into an agent orchestration framework. Individual tasks like retrieval, scoring, and the auction are still “traditional tools, in some sense,” he said, but “how the orchestrator is putting them together to decide on the ad to show is where the LLM intelligence is.”

![](https://substackcdn.com/image/fetch/$s_!jU95!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F90db2444-dbbb-471a-a574-24ef152d5642_2048x1177.png)

The orchestrator can loop back and retry instead of running each step once

To better understand and compare with traditional ad systems, let’s go over the Yosemite chat one step at a time.

**Step 1: Track the conversation in a session.** The simplest approach would treat each message as a separate ad request, the way a search engine treats each query. But this approach may lead to many issues like:

- misreading the user’s goal by looking at one message at a time
- starting the ad flow before the need is clear
- showing ads that get in the way of the user
- rerunning the whole flow from scratch each time the user sends a message

OpenAI’s ad system keeps a stateful session. The session holds the conversation context that ChatGPT sends to the ad system, so information from earlier turns carries forward. In the Yosemite example, when the question about new product lines arrives, the session already contains information about a two-day trip and cold weather next week, which are important signals.

![](https://substackcdn.com/image/fetch/$s_!d1nn!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F116e295a-e5dc-4ffb-994f-be866d45d4ca_2048x1132.png)

The session builds up over the conversation

An important part of the design is to decide how long old context should be included. This can be challenging because if the system keeps old queries for too long, it shows ads for needs the user has moved past. If it drops past turns too soon, it may miss needs the user still has. For example, suppose a user asks about flights from San Francisco to New York and then changes the subject. It is not obvious whether a New York flight deal should still appear a few turns later.

![](https://substackcdn.com/image/fetch/$s_!ShB7!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F113f16d0-a3b8-4756-bee0-51ac6894cd60_2048x618.png)

How long should old context count?

A search ad system mostly reacts to the latest query, but the team found that in chat, an earlier topic can still matter. People use chat the way they think. They move between topics and come back to them. Ritendra said the team could only learn this through experimentation, so it ran thousands of experiments on small groups of users to find what works.

By the end of this step, the system has an up-to-date view of the conversation for the orchestrator to read.

**Step 2: Rewrite the conversation into queries.**This step plays the same role as query rewriting in search discussed earlier, but its input is relevant, privacy-safe portions of recent conversation. Advertisers never see people’s ChatGPT conversations. The orchestrator first decides whether there is a commercial need at all. If there is one, it writes short queries that capture it. A query can be broader than what the user literally asked. For the Yosemite chat, OpenAI’s example shows two queries: [shoes appropriate for hiking trip] and [new [brand] product lines good for travel]. Each one combines details from more than one turn.

![](https://substackcdn.com/image/fetch/$s_!mzOn!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F9783e428-c165-42ba-8040-674d0ad0c89c_2048x753.png)

From conversation to ad queries

**Step 3: Retrieve, filter, and inspect ads.** In this step, the system finds candidate ads for each query. Similar to the traditional system, it starts with retrieval: using embedding models to retrieve ads that are semantically close to the query, even if they are worded differently. Karthik compared this step to retrieval in a retrieval-augmented generation (RAG) system. In both, something has to fetch the candidates before anything can be scored.

Once a batch of ads is retrieved, eligibility filters are applied to remove ads. These are often typical checks like budget, country, policy, and ad limits per advertiser.

Finally, the system runs an inspection. This step is something the traditional pipeline could not do. The orchestrator looks at the candidate ads and judges whether they fit the query it wrote. If none fit, it can reject them all, write a new query, and retrieve again.

![](https://substackcdn.com/image/fetch/$s_!bDyO!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F99597d35-e5f9-4e15-888b-4d41a9c82564_2048x707.png)

Retrieve, filter, and inspect

**Step 4: Score the candidates.** In this step, the system estimates how good each remaining ad would be for this user and this conversation. Depending on the implementation, you can use different signals. Prediction models often estimate whether the user will click, be happy with the ad, bounce back from a poor landing page, or convert. The orchestrator also judges the fit itself, against the query it wrote. Ritendra explained that the final ranking blends this judgment with a classical model’s probability of a click.

The team chose not to use the LLM for these predictions. It tried other approaches and settled on classical neural network models, because they work well at much lower cost in latency and compute. An LLM call is flexible but expensive, so it suits judging fit. A prediction model is cheap, so it suits scoring many ads.

![](https://substackcdn.com/image/fetch/$s_!lYmo!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F64f78372-f47f-4142-bcaf-f26a41863c17_2048x893.png)

Scoring blends LLM judgment with classical predictions

**Step 5: Try again or stop.** After each attempt, the orchestrator checks the outcome against certain reward functions. A reward function is a scoring rule that turns an outcome into one number. OpenAI did not share the exact formula but confirmed that if the best ad is good enough, the orchestrator moves on to the auction. If not, it goes back to Step 2 and tries again.

This chat-based ad system design is similar to hill climbing, where the system keeps the best result so far and tries to improve on it step by step. Inside one attempt, the steps run in a fixed order. Across attempts, the orchestrator decides which tools to call and how many attempts to make. The number of attempts has a limit that varies by country. Where users are more sensitive to latency, or the pool of ads is too small for another search to find anything new, extra attempts are not worth it. As Ritendra put it, “The tool call itself is a deterministic step. But what tools to call and how many times to call them is dynamic.”

![](https://substackcdn.com/image/fetch/$s_!ldzg!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fffba5208-578f-4d72-8f73-47e57e67c9cb_2048x1285.png)

The orchestrator keeps trying until an ad is good enough or it hits the limit

**Step 6: Run the auction.** In this final step, the orchestrator nominates the candidates that fit the conversation, and an auction tool picks the winner and sets the price. The ranking works much like the pCTR × bid rule in the traditional system, and Karthik noted that the predictions from Step 4 are its inputs. When a winner comes back, the orchestrator checks once more that it fits this conversation and this user.

By the end of this step, the system has a winning ad to send to ChatGPT.

![](https://substackcdn.com/image/fetch/$s_!GvTr!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fddbd1037-ea76-4eb8-ab7c-444e6966f5f9_2048x892.png)

The orchestrator nominates candidates, and the auction picks the winner and price

Most steps above rely on either the orchestrator’s intelligence to reason and decide the next step, or a traditional ad-related tool to retrieve and score ads. So what makes this system capable is the orchestrator’s judgment, which comes from training. Karthik named post-training as one of the team’s key challenges. The goal is to make the orchestrator reflect user value, balance it against advertiser value, and improve quickly. To do this, OpenAI’s strongest reasoning models judge the system’s results, a technique often called LLM-as-a-judge. Those judgments are then used to train the orchestrator. The same setup can train smaller, faster models for orchestration or retrieval.

![](https://substackcdn.com/image/fetch/$s_!47lj!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F59d67e03-7abe-4d0a-8043-99cb0cbfcf67_2048x931.png)

LLM-as-a-judge loop for training the orchestrator

Finding relevant ads is not the only important consideration in building an ad system. It has to happen reliably and fast.

**Reliable.** To keep ChatGPT answer generation reliable, the design keeps side work off the critical path. Ad selection runs in its own services, with separate models and separate code. ChatGPT sends the conversation and its updates to the ad system. This way, if ad serving is slow or down, the answer is unaffected.

![](https://substackcdn.com/image/fetch/$s_!ChK9!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F551f36e4-3e65-4dd2-a3da-2d21689ddcb8_2048x1168.png)

Ads stay off ChatGPT’s critical path

**Fast.** The system keeps answers fast by simply dropping late ads. Because the ad runs beside the answer, the two are in a race. ChatGPT never delays an answer to wait for an ad. If the answer is ready first, the ad request times out, and no ad appears for that turn.

When it comes to latency, there is an interesting difference between traditional search-based ad systems and chat-based systems. In search, the time limit is short and fixed. In chat, the limit depends on how long the answer takes. Suppose that one attempt takes about two seconds. A two-second answer leaves room for one attempt. A ten-second answer leaves room for several attempts, which potentially leads to better ads.

In the team’s experiments, more time kept improving the ad. Ritendra called this unusual: “Because ads are independent of ChatGPT, if ChatGPT took longer to answer a question, it gives you longer times to get a better ad, that’s pretty unique.” Karthik took the idea further. Most users are not done after one turn, so the system could keep working after the answer, in case the user comes back.

## What’s Next for Chat-Based Ads

In the near term, the team is improving relevance and building better ways to measure the value an ad brings to users. Beyond that, the team shared two potential directions.

**1. Ads you can talk to**

Today, a chat ad works much like a search ad. You click it and leave for the advertiser’s site. OpenAI is testing Sponsored Agents with select advertisers in the US. A user who clicks an ad can open a separate, clearly labeled conversation with an agent sponsored by the business [3].

![](https://substackcdn.com/image/fetch/$s_!tGcM!,w_1456,c_limit,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F2b01b06d-74ed-4b49-bc0a-f026b63f5e36_2048x984.png)

Today’s chat ads vs Sponsored Agents

Ritendra compared it to a person selling solar panels inside a home improvement store, a shop within a shop that you can talk to, with deals of its own. What value it adds, and what the merchant’s agent should be allowed to say, are still open questions.

**2. Ads for agents**

As agents do more work for users, fewer moments may involve a person reading an answer. Karthik noted that people still look at what their agents produce. The bigger idea is to let advertisers reach the agents themselves.

Whatever form chat ads take next, ChatGPT’s ad system shows the basic pattern. The traditional pipeline stays and becomes a set of tools. An LLM decides how to use those tools, and the whole ad system runs beside the answer without changing it.

## References

[1] [Testing ads in ChatGPT](https://openai.com/index/testing-ads-in-chatgpt/)

[2] [How we built ChatGPT’s novel ad stack for user trust and relevance](https://openai.com/index/building-chatgpt-ad-stack/)

[3] [“A clearly labeled conversation”: OpenAI tests Sponsored Agents in ChatGPT](https://thenextweb.com/news/openai-chatgpt-sponsored-agents-ads-manager-hubspot-shopify)
