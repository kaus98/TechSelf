---
title: "Do AI coding agents struggle with non-REST APIs? - Microsoft for Developers"
article: "do-ai-coding-agents-struggle-with-non-rest-apis-microsoft-for-developers-4c4dce52.md"
source: "Microsoft DevBlogs"
url: "https://devblogs.microsoft.com/blog/do-ai-coding-agents-struggle-with-non-rest-apis/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:59:20+00:00"
---

# Summary: Do AI coding agents struggle with non-REST APIs? - Microsoft for Developers

## Summary
AI coding agents did not struggle with non-REST APIs when documentation was provided, performing as reliably and cheaply as REST APIs across various models. Across 1,356 runs, agents succeeded equally often with REST, POST-only, and RPC-style APIs when docs were available, with the RPC style showing a slight edge in token usage. When documentation was absent, REST significantly outperformed the other styles, demonstrating that agents struggle more with discovery than with usage.

## Key points
- Agents performed equally across REST, POST-only, and RPC styles when documentation was provided.
- Without docs, REST showed the highest success rate (e.g., GPT-6.1 Terra at 97% for REST vs. 0% for RPC).
- Non-REST APIs often limit to GET/POST and use verb-named endpoints instead of resource paths.
- In the documented runs, REST used approximately 700 fewer tokens per run than RPC.
- The RPC style showed the most stumbling when docs were present, with about 5 fewer runs without a failed call than REST.
- When docs were absent, agents averaged about 10 failed calls per task on REST, compared to 28 on RPC.
- The study used a fictional inventory API named Binstock served in three styles: REST, POST-only, and RPC.
- In complex handover tasks, all styles tied in success rate, with token use within 3% across styles.

## Why it matters
Software engineers maintaining non-REST APIs should focus on making documentation easily accessible to agents, as this negates the style's inherent difficulty. Data practitioners evaluating agent performance should decide whether they are testing API *usage* (with docs) or API *discovery* (without docs).
