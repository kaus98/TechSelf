---
title: "2022 Intern Projects | Stitch Fix Technology – Multithreaded"
article: "2022-intern-projects-stitch-fix-technology-multithreaded-52c7334c.md"
source: "Stitch Fix Technology"
url: "https://multithreaded.stitchfix.com/blog/2023/01/03/intern-post/"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:00:38+00:00"
---

# Summary: 2022 Intern Projects | Stitch Fix Technology – Multithreaded

Here's a thinking process to arrive at the desired summary:

1.  **Analyze the Request:**
    *   Summarize the provided technical article text.
    *   Use *only* the article text (no external facts).
    *   Write in Markdown format only.
    *   Must have exactly these sections: `## Summary`, `## Key points`, `## Why it matters`.
    *   Constraints:
        *   Summary: 3-5 sentences (main idea, key facts/numbers, outcome).
        *   Key points: 4-8 bullet points (most important specifics).
        *   Why it matters: 1-2 sentences (who should care and why).

2.  **Analyze the Source Text (Scanning for main ideas/facts):**
    *   *Overall Context:* Four interns explored data science projects at Stitch Fix, focusing on algorithms and data insights.
    *   *Maria Olaru (Inventory Allocation/Search):* Investigated optimizing inventory allocation for Freestyle Search. Compared normalized relevance and personalization metrics to client satisfaction. Found differing trends, and stakeholders are collaborating on an experiment to test direct impact.
    *   *Eric O’Neill (Network Flow/Matching):* Worked on inventory targeting for Freestyle using the assignment problem. Formulated it as an IP, which is computationally intractable for large scale. Implemented a generalized Wallacher-Style GAP Canceling network flow algorithm, improving performance with heuristics/warm starts.
    *   *Pau Korpajarasoontorn (True Demand Forecasting):* Built a style-level true demand forecasting model. Used regression to impute true demand (controlling for seasonality/availability). Used N-BEATS (deep neural network) on imputed demand (52-week lookback, 26-week forecast). Beat baselines by 18% (MASE) and 8% (SMAPE).
    *   *Anna Dai (Trend-Level Analysis):* Investigated incorporating external fashion trends into inventory purchasing decisions. Used NLP on text/image data. Goal: quantify trends ("To what extent is trending at Stitch Fix?"). Started by pre-processing 758 unique terms (2017-2022) and mapping them to inventory attributes.

3.  **Drafting the Summary (3-5 sentences):**
    *   *Main Idea:* Four interns at Stitch Fix explored various data science projects to enhance inventory management and client experience across services like Fix and Freestyle.
    *   *Key Facts/Numbers:* Projects included optimizing inventory allocation using personalization/relevance metrics, solving the assignment problem via Wallacher-Style GAP Canceling, and forecasting true demand using N-BEATS (beating baselines by 18% MASE).
    *   *Outcome:* The work resulted in improved inventory targeting, a faster solver for client-product matching, and a framework for better purchasing decisions informed by external fashion trends. (This fits the 3-5 sentence requirement).

4.  **Drafting Key Points (4-8 bullets):** (Selecting the most distinct technical achievements)
    *   Olaru: Compared normalized relevance and personalization metrics to client satisfaction for Freestyle Search.
    *   Olaru: Found differing trends in how normalized relevance and personalization relate to client satisfaction.
    *   O'Neill: Re-framed the inventory targeting assignment problem as a directed graph solvable by network flow.
    *   O'Neill: Implemented a generalized Wallacher-Style GAP Canceling algorithm, enhanced with heuristics/warm starts.
    *   Korpajarasoontorn: Used regression to impute true demand by controlling for seasonality and availability.
    *   Korpajarasoontorn: Deployed N-BEATS (deep neural network) to forecast 26-week demand from 52-week lookback data.
    *   Dai: Used NLP to quantify external fashion trends, starting with 758 unique terms (2017-2022).

5.  **Drafting Why it Matters (1-2 sentences):**
    *   *Who:* Software engineers and data practitioners working in e-commerce/retail.
    *   *Why:* They
