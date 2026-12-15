---
title: "A resilient kernel log reporter"
article: "a-resilient-kernel-log-reporter-e51b7c45.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/linux-engineering-kernel-reporter-index/"
model: "Gemma-4-E4B"
generated_at: "2026-12-15T10:01:48+00:00"
---

# Summary: A resilient kernel log reporter

Here's a thinking process to arrive at the desired summary:

1.  **Analyze the Request:**
    *   Summarize the provided technical article.
    *   Use *only* the article text (no external facts).
    *   Output must be in Markdown format.
    *   Must have exactly these sections: `## Summary`, `## Key points`, `## Why it matters`.
    *   Constraints:
        *   Summary: 3-5 sentences (main idea, key facts/numbers, outcome).
        *   Key points: 4-8 bullet points (specifics: systems, methods, results).
        *   Why it matters: 1-2 sentences (who should care and why).
        *   No title or preamble text before `## Summary`.

2.  **Analyze the Article Content (Scanning for core themes):**
    *   **Problem:** Central kernel log storage is vulnerable when disk/network fails, especially on workstations lacking good management.
    *   **Solution (Log Shipping):** Jacob Root built a resilient log-shipper.
    *   **Log Shipping Details:**
        *   Binary uses `mlockall` to stay in memory.
        *   Reads directly from `/dev/kmsg` instead of `dmesg`.
        *   Uses background DNS resolution and caching to avoid disk dependency during service discovery.
        *   Uses plain UDP to send logs to collection servers (no backpressure/TCP dependency).
    *   **Solution (No Network/Disk):** Handling kernel panics without crashdump/disk/network.
    *   **No Network/Disk Details:**
        *   Uses the `pstore` subsystem (bare-bones persistent storage, often in firmware).
        *   Kernel arguments (`efi_pstore.pstore_disable=0`, `crash_kexec_post_notifiers=Y`) enable this.
        *   `systemd-pstore` drains logs on boot, but custom parsing was needed due to backend changes.
        *   Shipper reads/parses pstore and sends logs.
        *   Monitoring implemented to ensure pstore is empty.
    *   **Outcome/Use:** Logs are exposed via CLI/`why-reboot`. Proven useful on desktops (e.g., diagnosing random freezes) and capturing panics coinciding with disk issues.

3.  **Drafting the Summary (3-5 sentences):**
    *   *Main Idea:* The project created a resilient kernel log reporter to gather logs even when disk or network access fails.
    *   *Key Facts/Numbers:* The log-shipper avoids disk dependencies by using `mlockall` and reading from `/dev/kmsg`, and it handles network failure by utilizing the `pstore` subsystem.
    *   *Outcome:* These logs are now exposed via a CLI and `why-reboot` tool, proving highly valuable for debugging issues on workstations and capturing panics that would otherwise be lost. (4 sentences - perfect).

4.  **Drafting Key Points (4-8 bullets):**
    *   Log-shipper binary uses `mlockall` to ensure it remains in memory.
    *   Logs are read directly from `/dev/kmsg` instead of relying on `dmesg`.
    *   Service discovery is handled by background DNS resolution and caching to prevent blocking on disk failure.
    *   Log transmission uses plain UDP to avoid dependencies like TLS certificates.
    *   For network/disk failure, the system leverages the `pstore` subsystem for bare-bones persistent storage.
    *   Kernel arguments `efi_pstore.pstore_disable=0` and `crash_kexec_post_notifiers=Y` enable pstore logging during panics.
    *   A custom parser was written to read and reassemble logs from the EFI backend of pstore.
    *   Monitoring was added to the log-shipper to alert if pstore remains non-empty. (8 points - good coverage).

5.  **Drafting Why it Matters (1-2 sentences):**
    *   *Who:* Sysadmins and engineers at firms with
