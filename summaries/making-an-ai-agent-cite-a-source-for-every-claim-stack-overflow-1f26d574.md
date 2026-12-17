---
title: "Making an AI agent cite a source for every claim - Stack Overflow"
article: "making-an-ai-agent-cite-a-source-for-every-claim-stack-overflow-1f26d574.md"
source: "Stack Overflow Engineering"
url: "https://stackoverflow.blog/2026/12/03/making-an-ai-agent-cite-a-source-for-every-claim/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T20:47:47+00:00"
---

# Summary: Making an AI agent cite a source for every claim - Stack Overflow

## Summary
The article details how Mont3 enforces a strict rule in its AI-powered due-diligence tool, requiring every generated statement to link to its source, which is crucial for Swiss anti-money-laundering law compliance. While initial prompting was insufficient, the system now uses code to enforce citations, dropping any statement lacking a valid source. This rigorous process ensures that every piece of information, from key facts to status updates, is traceable, allowing analysts to reliably assess the findings.

## Key points
- The core rule mandates that every statement in the dossier must link to its source page, per Swiss AMLA Art. 7.
- Initial prompt instructions were insufficient, as only 51.5% of sentences in audited engines were fully supported by citations.
- The system uses a `coerceDossierText` function to enforce citations, dropping unlinked statements.
- A source is defined as an entry with a public HTTP/HTTPS address; "N/A" or bare IPs are excluded.
- The server now actively checks for missing sources, asking the model to confirm supporting entries before accepting the fact.
- The QA gate performs a final check, withholding the report if any statement remains unlinked.
- The system maintains a record of removed statements, including their original source, for operator review.
- Beyond linking, the system tracks how the source was obtained (fetched, search result, or "Not retrieved").

## Why it matters
Software engineers and data practitioners building AI agents need this pattern to move beyond simple prompting and implement robust, verifiable post-processing logic to guarantee factual grounding. This approach ensures that AI outputs meet strict regulatory or quality standards.
