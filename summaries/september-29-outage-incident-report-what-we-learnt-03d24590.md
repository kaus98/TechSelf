---
title: "September 29 Outage Incident Report: What we learnt"
article: "september-29-outage-incident-report-what-we-learnt-03d24590.md"
source: "Spotify Engineering"
url: "https://engineering.atspotify.com/2026/11/september-29-outage-incident-report-what-we-learnt/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:13:44+00:00"
---

# Summary: September 29 Outage Incident Report: What we learnt

## Summary
On September 29, Spotify experienced an outage triggered by conflicting changes in its deployment system, which impacted the main authentication system. The conflict caused the deployment system to incorrectly set the replica count for Argo Rollout services, leading to an erroneous reconciliation loop that overwhelmed remaining instances. Full recovery took until 19:34 UTC, with most regions recovering by 16:30 UTC, after the system handled 200 times the normal traffic load.

## Key points
- The outage was caused by two independently tested but conflicting deployment system changes affecting Kubernetes Deployments and Argo Rollouts.
- The conflict resulted in the deployment system overriding the autoscaler by setting the `minReplicas` field on every sync.
- The issue was specific to services using Argo Rollouts that also had a testing environment.
- The incident involved a "thundering herd" effect, with the login system handling 200x normal traffic upon recovery.
- Key contributing factors included deployment configuration mismatch and insufficient capacity safeguards.
- Recovery involved manual interventions, such as setting the login service to 3x normal resources at 17:25 UTC.
- The timeline showed errors starting at 13:45 UTC and the incident being declared "all-clear" at 19:34 UTC.

## Why it matters
Software engineers and data practitioners should care because this details a complex, multi-layered failure mode involving deployment tooling (ArgoCD), autoscaling logic, and traffic surge handling. It provides concrete lessons on preventing configuration drift and managing recovery under extreme load.
