---
title: "A FUSE server for our in-house storage backend"
article: "a-fuse-server-for-our-in-house-storage-backend-da2df510.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/linux-engineering-depot-fuse-index/"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:01:02+00:00"
---

# Summary: A FUSE server for our in-house storage backend

Here's a thinking process to arrive at the desired summary:

1.  **Analyze the Request:**
    *   Summarize the provided technical article.
    *   Use *only* the article text (no external facts).
    *   Output must be in Markdown format.
    *   Must have exactly these sections: `## Summary`, `## Key points`, `## Why it matters`.
    *   Constraints:
        *   Summary: 3-5 sentences (main idea, key facts/numbers, outcome).
        *   Key points: 4-8 bullet points (most important specifics).
        *   Why it matters: 1-2 sentences (who should care and why).
        *   No title or introductory text before `## Summary`.

2.  **Analyze the Article Content (Scanning for key information):**
    *   **Problem:** Jane Street's in-house storage system, Depot (an S3-like object store written in OCaml), hit scaling limits for high-throughput research workloads, and existing external products were insufficient.
    *   **Solution:** Develop a high-performance, read-only FUSE server to expose Depot via the POSIX filesystem interface.
    *   **Implementation Details:** Kian Kasad used an OCaml-native FUSE library (instead of `libfuse` to avoid blocking IO/FFI issues).
    *   **FUSE Protocol:** Implemented custom protocol handling, required careful testing (using captured production data), and addressed the requirement of reading/writing exactly one message per syscall.
    *   **Depot Integration Challenges:** Mapping Depot's semantics (immutable objects) to POSIX. Specific issues: long names (7k vs 1k/256) and hardlinks/bundles (treating each bundle view as a separate object).
    *   **Performance:** Initial benchmark was ~30 MiB/s.
        *   Optimization 1: Allowing concurrent reads (doubled throughput).
        *   Optimization 2 (Most impactful): Reducing data copying (from `string` type).
    *   **Outcome:** Reached read speeds of 1.3 GiB/s.

3.  **Drafting the Summary (3-5 sentences):**
    *   *Draft 1:* Jane Street developed Depot, an in-house OCaml object store, but needed a way to expose it to POSIX-dependent research tools. They built a high-performance, read-only FUSE server to bridge this gap. Initially, performance was low at ~30 MiB/s. By enabling concurrent reads and eliminating unnecessary data copying, the system achieved a final read speed of 1.3 GiB/s. (4 sentences - looks good).

4.  **Drafting Key Points (4-8 bullets):**
    *   Must cover the core components, methods, and results.
    *   *List:*
        *   Depot is an in-house, OCaml-written, S3-like object store.
        *   The FUSE server exposes Depot via the POSIX filesystem interface.
        *   The implementation used a custom OCaml-native FUSE library, avoiding blocking IO from `libfuse`.
        *   Protocol handling required careful testing using captured production data.
        *   Semantic mapping addressed long names (7k $\rightarrow$ 1k/256) and treated Depot "bundles" as distinct filesystem objects to support hardlinks.
        *   Initial performance was ~30 MiB/s.
        *   Performance was boosted by allowing concurrent reads and reducing data copying (avoiding 8 GiB allocation for 4 GiB files).
        *   The final achieved read speed was 1.3 GiB/s. (8 points - perfect).

5.  **Drafting Why it Matters (1-2 sentences):**
    *   *Focus:* Who cares (Engineers/Data Practitioners) and why (High-throughput access, overcoming scaling limits).
    *   *Draft 1:* Software engineers and data practitioners should care because this solution provides high-throughput, POSIX-compatible access to massive datasets stored in the custom Depot
