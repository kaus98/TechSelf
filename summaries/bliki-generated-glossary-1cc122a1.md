---
title: "bliki: Generated Glossary"
article: "bliki-generated-glossary-1cc122a1.md"
source: "Martin Fowler"
url: "https://martinfowler.com/bliki/GeneratedGlossary.html"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:35:38+00:00"
---

# Summary: bliki: Generated Glossary

## Summary
When using Large Language Models (LLMs) in specialized domains, their lack of familiarity with domain-specific vocabulary hinders effectiveness. A technique to address this is to use an LLM to generate a glossary of the domain's terminology from organizational sources like documents and emails. This glossary should detail terms, noting alternative definitions and contexts, and then be reviewed by human experts before being made available for LLM consumption.

## Key points
- LLMs struggle with specialized vocabulary not present in their training data.
- Glossary generation can use various organizational sources (documents, emails, chat logs, audio/video transcripts).
- The generator should identify both novel and unfamiliar uses of known terms.
- Definitions should be precise, concise, and include notes for alternative usages.
- Glossaries should be version-controlled, regularly reviewed, and easily consumable by other LLMs.
- It is recommended to use separate glossaries for different Bounded Contexts rather than one monolithic one.
- Glossaries can inform code generation and be checked by "Sensors in a harness."
- Entries can include terms that should be avoided, along with suggested replacements or deprecation periods.

## Why it matters
Software engineers and data practitioners working in large organizations should care because this process directly mitigates the language barrier between domain knowledge and AI capability, leading to more accurate and context-aware LLM outputs.
