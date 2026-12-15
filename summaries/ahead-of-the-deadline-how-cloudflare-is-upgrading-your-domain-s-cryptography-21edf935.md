---
title: "Ahead of the deadline: how Cloudflare is upgrading your domain's cryptography"
article: "ahead-of-the-deadline-how-cloudflare-is-upgrading-your-domain-s-cryptography-21edf935.md"
source: "Cloudflare Blog"
url: "https://blog.cloudflare.com/pq-your-domain/"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:07:08+00:00"
---

# Summary: Ahead of the deadline: how Cloudflare is upgrading your domain's cryptography

Here's a thinking process to arrive at the desired summary:

1.  **Analyze the Request:**
    *   **Goal:** Summarize the provided technical article.
    *   **Constraint 1:** Use *only* the article text (no external facts).
    *   **Constraint 2:** Write in Markdown format.
    *   **Constraint 3:** Must have exactly these sections: `## Summary`, `## Key points`, `## Why it matters`.
    *   **Constraint 4 (Summary Length):** 3-5 sentences (main idea, key facts/numbers, outcome).
    *   **Constraint 5 (Key Points Length):** 4-8 bullet points (most important specifics).
    *   **Constraint 6 (Why it Matters Length):** 1-2 sentences.
    *   **Constraint 7:** No title or text before `## Summary`.

2.  **Analyze the Article Content (Scanning for key information):**
    *   **Main Idea:** Cloudflare is accelerating the migration to Post-Quantum (PQ) cryptography to address mathematical weaknesses in classical cryptography.
    *   **Key Facts/Numbers:**
        *   Reissuing Cloudflare-managed certificates by January 15, 2027 (ahead of deadlines).
        *   Visitor-to-Cloudflare connection: 70% of browser traffic uses PQ encryption.
        *   Deadlines: Windows (Feb 23, 2027), Chrome/Edge (Mar 15, 2027) will reject P-256 CA keys.
        *   Action: Cloudflare is reissuing over 100 million certificates.
        *   Optimization: New BoringSSL optimizations made P-384 signing 14 times faster.
    *   **Outcome:** Sites proxied by Cloudflare will be protected by P-384 interim certificates by Jan 15, 2027, preventing browser blocks.

3.  **Drafting the Summary (3-5 sentences):**
    *   *Drafting focus:* PQ migration is urgent due to newly disclosed mathematical weaknesses in classical cryptography. Cloudflare is proactively reissuing certificates on the visitor-to-Cloudflare connection, moving them from P-256 to P-384. This action is being completed by January 15, 2027, ahead of browser deadlines (Windows on Feb 23, Chrome/Edge on Mar 15, 2027). Furthermore, Cloudflare has optimized BoringSSL, making P-384 signing 14 times faster.

4.  **Drafting Key Points (4-8 bullets):**
    *   Urgency driven by mathematical weaknesses disclosed by AI.
    *   Cloudflare is reissuing managed certificates to use P-384 CA keys.
    *   The visitor-to-Cloudflare connection already uses PQ encryption for over 70% of browser traffic.
    *   Cloudflare will finish reissuing certificates by January 15, 2027.
    *   Browser deadlines are February 23, 2027 (Windows) and March 15, 2027 (Chrome/Edge) for P-256 rejection.
    *   For self-managed certificates, users must replace P-256 chains by February 23, 2027.
    *   New BoringSSL optimizations made P-384 signing 14 times faster.

5.  **Drafting Why it Matters (1-2 sentences):**
    *   *Focus:* Who cares (Site Owners/Engineers) and why (to avoid being blocked by browsers).
    *   *Draft:* Site owners must care to ensure their domains are protected against cryptographic weaknesses; failure to upgrade will result in their sites being blocked by browsers.

6.  **Review and Final Polish:** (Checking against all constraints)
    *   Markdown only? Yes.
    *   No text before `## Summary`? Yes.
    *   Summary: 4 sentences (3-5 range)? Yes
