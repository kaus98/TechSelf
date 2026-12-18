---
title: "Troubleshooting systemd with SystemTap"
article: "troubleshooting-systemd-with-systemtap-abc3c9e1.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/troubleshooting-systemd-with-systemtap/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:45:16+00:00"
---

# Summary: Troubleshooting systemd with SystemTap

## Summary
The article details troubleshooting issues with systemd reliability, specifically when cron jobs failed unexpectedly, which was traced to a "mount storm" caused by rapid automounting of directories. The core problem was that systemd's message queues (`BUS_RQUEUE_MAX` and `BUS_WQUEUE_MAX`) would fill up, leading to `ENOBUFS` errors and hung processes. By using SystemTap, the author confirmed the queue overflow and then inspected the messages, revealing that systemd units were being created for each automounted directory, which was the root cause of the queue saturation.

## Key points
- The issue manifested as failures in cron jobs and general system unreliability, accompanied by messages like "Failed to propagate agent release message: No buffer space available."
- The problem was linked to the Linux automounter causing a "mount storm," which overwhelmed systemd's internal message queues.
- Systemd uses units to track processes, and D-Bus is the communication bus that experienced the buffer overflow.
- The relevant queue limits are defined by `BUS_RQUEUE_MAX` and `BUS_WQUEUE_MAX` in `sd-bus.c` and `bus-internal.h`, set to $192 \times 1024$.
- SystemTap was used to instrument and monitor the `bus_send_internal` function in real-time.
- The queue filling up was primarily the write queue (`WQUEUE`), reaching 196,608 items before returning `ENOBUFS`.
- SystemTap probes allowed inspection of the message data, revealing that `interface`, `member`, and `path` contained information about the units being created.
- The data confirmed that systemd units were being set up for each automounted directory (e.g., `usr_2dmount_2dapp_2dbucket1_2emount`).

## Why it matters
Software engineers and data practitioners working with Linux infrastructure should care because this demonstrates how deep system components (systemd, D-Bus) can fail due to seemingly simple resource exhaustion (queue limits) triggered by application behavior (automount storms).
