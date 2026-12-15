---
title: "5 steps of NLP: Natural language processing explained"
source: "Twilio Blog"
source_id: "twilio-blog"
category: "company"
url: "https://www.twilio.com/en-us/blog/insights/ai/nlp-steps"
author: "Jesse Sumrak"
published: "2026-12-08"
fetched_at: "2026-12-15T05:13:44+00:00"
tags: []
---

# 5 steps of NLP: Natural language processing explained

_Original: https://www.twilio.com/en-us/blog/insights/ai/nlp-steps_

Time to read:

December 09, 2026

Written by

Jesse Sumrak

Twilion

Reviewed by

Ayanna Julien

Twilion

---

- NLP works in five layers: Lexical, syntactic, semantic, discourse, and pragmatic analysis each add a level of understanding.
- Each step answers a different question: What are the words? Are they arranged correctly? What do they mean? What do they refer to? What does the speaker intend?
- Modern models blend the steps: LLMs don't run five separate stages, but they still have to solve all five problems to understand language.
- Pragmatics is the hardest step: Sarcasm, idioms, and implied requests trip up NLP systems most, and they show up constantly in customer conversations.

## 5 steps of NLP: Natural language processing explained

Natural language processing (NLP) breaks language down in five steps: lexical analysis, syntactic analysis, semantic analysis, discourse integration, and pragmatic analysis. Each step adds a layer, moving from individual words to grammar, meaning, context, and finally intent.

Your customers produce a mountain of language every day—support calls, chat transcripts, reviews, survey answers. NLP is how software makes sense of it at scale. Here's what each step does, with examples, and how the classic five-step model maps to the LLMs and voice AI agents businesses use today.

## What is NLP?

Natural language processing (NLP) is a branch of artificial intelligence that helps computers analyze, understand, and generate human language, both written and spoken. It combines linguistics with machine learning, and most NLP today runs on deep learning models called transformers.

Businesses use NLP to understand customers at scale and automate conversations. Common applications include:

- Speech recognition: Turning spoken audio into text, like transcribing a support call
- Text to speech: Turning written text into natural-sounding audio for IVRs and voice agents
- Natural language understanding (NLU): Working out what a customer wants from what they said or typed
- Chatbots and voice AI agents: Understanding customer questions and responding in real time
- Sentiment analysis: Gauging how customers feel about your products, service, or brand
- Urgency detection: Flagging messages that need a fast response
- Autocorrect: Catching typos and suggesting fixes

## NLP steps

![Diagram of the 5 steps of natural language processing: lexical analysis, syntactic analysis, semantic analysis, discourse integration, and pragmatic analysis](https://www.twilio.com/content/dam/twilio-com/global/en/blog/legacy/2023/nlp-steps/twilio_NLP.png)

Linguists and computer scientists describe NLP in five steps. Each one builds on the one before it.

| Step | What it analyzes | Question it answers | Example |
|---|---|---|---|
| 1. Lexical analysis | Words and their parts | What are the words? | Splitting "unimaginable" into un + imagine + able |
| 2. Syntactic analysis | Grammar and word order | Is it structured correctly? | Flagging "Dave do jumps" as ungrammatical |
| 3. Semantic analysis | Literal meaning | Does it make sense? | Flagging "Manhattan calls out to Dave" as literally impossible |
| 4. Discourse integration | Surrounding sentences | What does it refer to? | Linking "it" back to "Manhattan" |
| 5. Pragmatic analysis | Intent and context | What does the speaker mean? | Reading "Manhattan speaks to all its people" as a metaphor |

### 1. Lexical analysis

Lexical analysis breaks text into its smallest useful pieces. It splits text into sentences and words (a process called tokenization), tags each word with its part of speech (POS), and breaks words into morphemes—the smallest units of meaning, which can't be divided further. There are two types of morphemes:

- Free morphemes function independently as words (like “cow” and “house”).
- Bound morphemes make up larger words. The word “unimaginable” contains the morphemes “un-” (a bound morpheme signifying a negative context), “imagine” (the free morpheme root of the whole word), and “-able” (a bound morpheme meaning "capable of being").

For example, lexical analysis of "Customers can't find the cancel button" splits the sentence into words, tags "customers" and "button" as nouns and "find" as a verb, and breaks the contraction "can't" into "can" and "not."

### 2. Syntactic analysis

Syntax is the set of rules for how words combine into phrases and sentences. Syntactic analysis (also called parsing) checks a sentence's grammar and maps how its words relate to each other—which word is the subject, which is the verb, and what modifies what.

For instance, the sentence “Dave wrote the paper” passes a syntactic analysis check because it’s grammatically correct. Conversely, a syntactic analysis categorizes a sentence like “Dave do jumps” as syntactically incorrect.

### 3. Semantic analysis

Semantics is the study of meaning. Semantic analysis works out the literal meaning of words and sentences, including which sense of a word applies—whether "charge" means a fee or a battery level, for example. It looks at each sentence on its own, without the sentences around it.

For instance, “Manhattan calls out to Dave” passes a syntactic analysis because it’s a grammatically correct sentence. However, it fails a semantic analysis. Because Manhattan is a place (and can’t literally call out to people), the sentence’s meaning doesn’t make sense.

### 4. Discourse integration

Discourse is language that runs longer than a single sentence, like a conversation, an email thread, or a paragraph. Discourse integration uses earlier sentences to make sense of the current one, especially pronouns and other references.

For instance, if one sentence reads, “Manhattan speaks to all its people,” and the following sentence reads, “It calls out to Dave,” discourse integration checks the first sentence for context to understand that “It” in the latter sentence refers to Manhattan.

The same thing happens in a support chat. If a customer writes "I ordered the blue jacket last week" and then "It still hasn't shipped," discourse integration connects "it" to the jacket.

### 5. Pragmatic analysis

Pragmatics is the study of what people mean, beyond what they literally say. Pragmatic analysis uses context to work out the speaker's intent.

For instance, a pragmatic analysis can uncover the intended meaning of “Manhattan speaks to all its people.” Methods like neural networks assess the context to understand that the sentence isn’t literal, and most people won’t interpret it as such. A pragmatic analysis deduces that this sentence is a metaphor for how people emotionally connect with places.

This step matters most in customer conversations. When a caller says "Great, another hour on hold," the literal meaning is positive, but the intent is frustration. Pragmatic analysis is what lets a sentiment model or voice AI agent pick up on that.

## How the 5 steps work in modern NLP (and LLMs)

The five-step model comes from linguistics. Early NLP systems ran each step as its own stage, with hand-written rules for each one.

Modern systems work differently. Large language models (LLMs), like the ones behind ChatGPT, learn all five layers at once from huge amounts of text, so there's no separate lexical or pragmatic stage you can point to. They still have to solve the same five problems.

A typical NLP pipeline today looks like this:

1. Input: Collect text, or turn speech into text with speech recognition.
2. Tokenization: Split the text into tokens (words or word pieces) the model can process. This is the modern version of lexical analysis.
3. Embedding: Convert each token into numbers that capture its meaning and how it relates to other words.
4. Modeling: A transformer model processes the tokens in context, handling syntax, semantics, discourse, and pragmatics together.
5. Output: Return a result, such as a label, a summary, an extracted value, or a generated reply, and turn it back into speech for voice channels.

## Frequently asked questions about NLP

### What are the five main steps in NLP?

The five steps are lexical analysis, syntactic analysis, semantic analysis, discourse integration, and pragmatic analysis. Together, they move from breaking down words to understanding context and intent.

### How does NLP differ from natural language understanding (NLU)?

NLP is the broader field that covers analyzing and processing human language. NLU is a subset that focuses specifically on understanding meaning and intent within that language.

### What’s an NLP diagram used for?

An NLP diagram visually represents how data flows through each stage of processing. It’s a handy way to explain complex language algorithms to both technical and non-technical audiences.

### Why is pragmatic analysis important in NLP?

Pragmatic analysis looks at intended meaning, not just literal meaning. This is key for detecting metaphors, sarcasm, or implied intent—essential for building chatbots or voice assistants that feel more human.

### Can businesses use NLP without advanced AI teams?

Yes. Many APIs, including Twilio’s Programmable Voice, come with NLP features built in, so developers can add sentiment detection, speech recognition, or text-to-speech without creating custom models from scratch.

## Put NLP to work in your customer conversations with Twilio

Every step of NLP, from splitting words to reading intent, is now available through an API call. Twilio gives you the building blocks to use it in real customer conversations:

- Programmable Voice: Add speech recognition and natural-sounding text to speech to calls and IVRs.
- ConversationRelay: Connect callers to the LLM of your choice to build real-time voice AI agents.
- Conversational Intelligence: Transcribe calls and pull out sentiment, intent, and other insights automatically.

[Sign up for a free Twilio account](https://www.twilio.com/try-twilio) to start building.

## Related Posts

## Related Resources

From APIs to SDKs to sample apps

API reference documentation, SDKs, helper libraries, quickstarts, and tutorials for your language and platform.

The latest ebooks, industry reports, and webinars

Learn from customer engagement experts to improve your own communication.

Twilio's developer community hub

Best practices, code samples, and inspiration to build communications and digital engagement experiences.
