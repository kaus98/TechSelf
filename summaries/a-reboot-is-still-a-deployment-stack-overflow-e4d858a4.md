---
title: "A Reboot Is Still a Deployment - Stack Overflow"
article: "a-reboot-is-still-a-deployment-stack-overflow-e4d858a4.md"
source: "Stack Overflow Engineering"
url: "https://stackoverflow.blog/2026/11/24/a-reboot-is-still-a-deployment/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:24:42+00:00"
---

# Summary: A Reboot Is Still a Deployment - Stack Overflow

## Summary
A deployment is not truly finished until the service performs a meaningful task, rather than just restarting successfully. The article highlights that a host reboot can alter more than just the application code, citing an example where a CPU limit change drastically affected performance. To validate recovery, a service must complete a job, which involves processing data and recording a result. The key takeaway is that the team must explicitly define who owns the validation process before a shutdown occurs.

## Key points
- A deployment is considered finished only when the new version performs real work (e.g., serving a request or processing a job).
- A service's operation depends on more than code; a change in container CPU limit from two to one slowed a process from 42.1s to 83.6s.
- Canonical is moving to a weekly kernel release cycle for Ubuntu, requiring weekly reboots.
- Livepatch allows patching critical kernel vulnerabilities while the system runs, but restarts still occur on a schedule.
- A job is complete only when the worker processes the request, writes the file, and marks the job as done in the queue.
- A rehearsal showed that after a restart, a worker's process, claim gate, and job completion record can disagree.
- Systemd dependencies (`RequiresMountsFor=`, `Type=notify`) help validate prerequisites, but the application must confirm the job completion.
- A rollback only restores the kernel; it does not automatically restore application state like completed queue records or exported files.

## Why it matters
Software engineers and data practitioners should care because relying solely on "service is up" checks is insufficient for validating production readiness after infrastructure changes. Defining clear ownership over the "unfinished job" ensures that the true state of the service is verified before declaring a deployment complete.
