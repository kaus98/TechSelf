---
title: "Quarkus Releases Version 4.0 with Vert.x 5, Hibernate ORM 8, Quarkus Data, and More"
article: "quarkus-releases-version-4-0-with-vert-x-5-hibernate-orm-8-quarkus-data-and-more-6935eb2c.md"
source: "InfoQ"
url: "https://www.infoq.com/news/2026/12/quarkus-4-0/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:06:03+00:00"
---

# Summary: Quarkus Releases Version 4.0 with Vert.x 5, Hibernate ORM 8, Quarkus Data, and More

## Summary
Quarkus 4.0 introduces significant updates, raising the minimum Java version to 21 and migrating the networking layer to Eclipse Vert.x 5 and Netty 4.2. Key additions include the experimental Quarkus Data extension, HTTP/3 support, and an Observability dashboard in the Dev UI. The outcome is a more modern, performant, and feature-rich framework, though developers must account for breaking changes, especially around Jackson 3 migration.

## Key points
- Minimum Java version is now 21, with Java 25 recommended.
- Networking layer is upgraded to Eclipse Vert.x 5 and Netty 4.2.
- Jackson is upgraded from 2 to 3, requiring changes in customizer implementation.
- Quarkus Data is introduced, allowing compile-time validated queries via repository interfaces built on Hibernate ORM 8.
- HTTP/3 support is available via the `quarkus-http3` extension, requiring TLS.
- Blocking REST endpoints can run on virtual threads by setting a build-time property.
- The `quarkus-observation` extension integrates Micrometer Observation API for unified metrics and traces.
- OpenTelemetry defaults now enable metrics and logs, with 10% trace sampling outside dev mode.

## Why it matters
Software engineers and data practitioners should care because Quarkus 4.0 provides modern foundations (Java 21, Vert.x 5) and powerful new features like compile-time query validation via Quarkus Data.
