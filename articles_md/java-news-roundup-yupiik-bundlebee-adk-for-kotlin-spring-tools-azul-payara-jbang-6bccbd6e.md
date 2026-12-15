---
title: "Java News Roundup: Yupiik BundleBee, ADK for Kotlin, Spring Tools, Azul Payara, JBang, Hibernate"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/news/2026/12/java-news-roundup-dec07-2026/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Michael Redlich"
published: "2026-12-14"
fetched_at: "2026-12-15T11:07:34+00:00"
tags: ["java news roundup dec07 2026", "Development", "Architecture & Design", "Yupiik", "JDK 28", "Jakarta EE", "Google ADK for Kotlin", "JBang", "Java", "Spring AI"]
---

# Java News Roundup: Yupiik BundleBee, ADK for Kotlin, Spring Tools, Azul Payara, JBang, Hibernate

_Original: https://www.infoq.com/news/2026/12/java-news-roundup-dec07-2026/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [News](https://www.infoq.com/news) Java News Roundup: Yupiik BundleBee, ADK for Kotlin, Spring Tools, Azul Payara, JBang, Hibernate

[Java](https://www.infoq.com/java/)

[QCon High-Performing Teams Certification (online, Jan 12): Build a clearer operating model for your team.](https://certification.qconferences.com/leadership?utm_source=infoq&utm_medium=referral&utm_campaign=infoqyellowbox_qcertification-teams27  )

Dec 14, 2026 5 min read

by

- [Michael Redlich](https://www.infoq.com/profile/Michael-Redlich/)

#### Follow us on

This week's Java roundup for December 7th, 2026, features news highlighting: new TornadoVM AI Connector and Spring AI Agent utilities; GA releases of Yupiik BundleBee 2.0 and ADK for Kotlin 2.0; point releases of TornadoVM, Spring Tools, JBang and Yupiik Fusion; the third release candidate of Hibernate 8.0; and the December 2026 edition of Azul Payara; and the latest update on Jakarta EE 12.

#### JDK 28

[Build 28](https://github.com/openjdk/jdk/releases/tag/jdk-28%2B28) of the JDK 28 [early-access builds](https://jdk.java.net/28/) was made available this past week featuring [updates](https://github.com/openjdk/jdk/compare/jdk-28%2B27...jdk-28%2B28) from Build 27 that include fixes for various [issues](https://bugs.openjdk.org/issues/?jql=project%20%3D%20JDK%20AND%20fixversion%20%3D%2028%20and%20%22resolved%20in%20build%22%20%3D%20b28%20order%20by%20component%2C%20subcomponent). More details on this release may be found in the [release notes](https://jdk.java.net/28/release-notes).

#### JDK 29

[Build 2](https://github.com/openjdk/jdk/releases/tag/jdk-29%2B2) of the JDK 29 [early-access builds](https://jdk.java.net/29/) was also made available this past week featuring [updates](https://github.com/openjdk/jdk/compare/jdk-29%2B1...jdk-29%2B2) from Build 1 to resolve these initial [issues](https://bugs.openjdk.org/issues/?jql=project%20%3D%20JDK%20AND%20fixversion%20%3D%2029%20and%20%22resolved%20in%20build%22%20%3D%20b02%20order%20by%20component%2C%20subcomponent). There are no release notes at this time.

For [JDK 28](https://openjdk.org/projects/jdk/28/) and [JDK 29](https://openjdk.org/projects/jdk/29/), developers are encouraged to report bugs via the [Java Bug Database](https://bugreport.java.com/bugreport/).

#### Jakarta EE

In his weekly [Hashtag Jakarta EE](https://www.agilejava.eu/) blog, [Ivar Grimstad](https://se.linkedin.com/in/ivargrimstad), Jakarta EE Developer Advocate at the Eclipse Foundation, provided an [update](https://www.agilejava.eu/2026/12/13/hashtag-jakarta-ee-363/) on Jakarta EE 12, writing:

> As you probably are aware by now, [Jakarta EE 12 Core Profile](https://jakarta.ee/specifications/coreprofile/12/) will not be released in December. The updated release date is set to February 15, 2027. The progress is good on most of the specifications. Even [Jakarta RESTful Web Services 5.0](https://jakarta.ee/specifications/restful-ws/5.0/) has picked up the pace. The concern there is that there is not much activity in the [Eclipse Jersey](https://eclipse-ee4j.github.io/jersey/) project. Eclipse Jersey is one of the implementations of Jakarta RESTful Web Services and the one that [Eclipse GlassFish](https://glassfish.org/) uses. So, unless there is some progress there soon, it will not be likely that GlassFish can be the ratifying implementation of Jakarta EE 12 Core Profile. If you are involved in this project, or want to be, please check in on the mailing list and offer your help.

The planned releases for the [Web Profile](https://jakarta.ee/specifications/webprofile/12/) and [Platform](https://jakarta.ee/specifications/platform/12/) are scheduled for March 31 and May 15, 2027, respectively.

#### TornadoVM

The TornadoVM team has [introduced](https://www.tornadovm.org/blogs/tornadovm-ai-connector-docs-and-examples-inside-claude-chatgpt-grok) the TornadoVM [AI Connector](https://mcp.tornadovm.org/), a free, read-only MCP server that works with Claude, ChatGPT, Grok and coding agents such as Claude Code. The connector was designed to provide a user’s AI assistant to the TornadoVM documentation, API reference and runnable examples. And it ports Java code to the GPU with the real TornadoVM API instead of an estimated one.

The team has also released [TornadoVM](https://www.tornadovm.org/) 8.3.0 that delivers bug fixes and notable changes such as: support for the TensorFloat-32 (TF32) compute mode in the **`KernelContext`** class; and an automatic [build](https://mcp.tornadovm.org/manifest.json) of the TornadoVM AI connector after each release that eliminates a manually rebuild. Further details on this release may be found in the [release notes](https://github.com/beehive-lab/TornadoVM/releases/tag/v8.3.0).

#### Spring Framework

The Spring AI team has [introduced](https://spring.io/blog/2026/12/03/spring-ai-agent-announcement) their [Spring AI Agent](https://github.com/spring-projects-experimental/spring-ai-agent/blob/main/README.md), a new type-safe agentic foundations utility for Java and Kotlin. Built on top of the recently released Spring AI 2.1.0, this new utility offers: foundations designed for any kind of agent; a new way to build and orchestrate agents with type-safe graphs; enterprise-grade agentic features; and interoperability with support for the [A2A protocol](https://a2a-protocol.org/latest/).

The [release](https://spring.io/blog/2026/12/09/spring-tools-5-5-0-released) of [Spring Tools](https://github.com/spring-projects/spring-tools/blob/main/README.md) 5.5.0 ships with bug fixes and new features such as: an update to the [latest release](https://eclipseide.org/release/noteworthy/2026-12/) of Eclipse IDE 2026-12; improvements to the [Logical Structure View](https://github.com/spring-projects/spring-tools/wiki/Logical-Structure-View) that includes tracking changes against a **`git`** baseline with a **`diff`** view, preferences to show/hide non-Spring projects, and control package nodes and root packages; and validation for the Spring Framework **`@ModelAttribute`** annotation. More details on this release may be found in the [release notes](https://github.com/spring-projects/spring-tools/releases/tag/5.5.0.RELEASE).

#### Azul Payara

The [release](https://www.azul.com/blog/whats-new-in-the-december-2026-azul-payara-release/) of [Azul Payara](https://www.azul.com/products/payara-server/) 7.7.0, the December 2026 edition, includes Community Edition 7.2026.12, Enterprise Edition 6.45.0 and Enterprise Edition 5.94.0. Along with bug fixes and component upgrades, all three editions provide notable resolutions to: CVE-2026-121002, a vulnerability that affects the path traversal in the log viewer of the REST interface that allows an attacker, disguised as an authenticated administrator, to read arbitrary files accessible to the server process; an HTTP/2 stream leak; clear text of SSH node passwords written to the log; and a problem with the **`asadmin restart-deployment-group`** subcommand. Further details on this release may be found in the [release notes](https://docs.azul.com/payara/release-notes/release-notes-7.7.0.html) and the Azul Payara [security advisories](https://docs.azul.com/payara/security/security-fix-list.html) page.

#### ADK for Kotlin

Less than three months [since the release of version 1.0](https://developers.googleblog.com/announcing-adk-for-kotlin-10-building-production-ready-ai-agents-in-kotlin-android-and-beyond/), Google has [released](https://developers.googleblog.com/announcing-adk-for-kotlin-20-graph-based-workflows-and-production-ready-agents-for-the-jvm/) version 2.0 of the [ADK for Kotlin](https://adk.dev/get-started/kotlin/), an agent development kit for building production-ready AI agents in Kotlin and Android.

First [introduced](https://developers.googleblog.com/adk-kotlin-android-building-ai-agents/) in May 2026, this new version delivers bug fixes, documentation improvements and new features such as: graph-based workflows for more robust hierarchical multi-agent systems that can guarantee deterministic business rules, concurrent fan-out and fan-in branches, bounded retry loops, and human approval checkpoints; an expanded model ecosystem that now include Claude, OpenAI Chat Completion and Spring AI; and improvements to the [ADK Dev Server](https://adk.dev/api-reference/kotlin/google-adk-kotlin-webserver/com.google.adk.kt.webserver.dev/-adk-dev-server/index.html) that can now render directly interactive workflow graphs in the Development UI and export OpenTelemetry spans. More details on this release may be found in the [release notes](https://github.com/google/adk-kotlin/releases/tag/v2.0.0).

#### Hibernate

The [third release candidate](https://in.relation.to/2026/12/11/orm-80-cr3/) of [Hibernate ORM](https://hibernate.org/orm/) 8.0.0 ships with bug fixes and notable changes such as: improvements to how history revisions are written to the audit log; support for a SQL **`MERGE`** on entities annotated with **`@DynamicInsert`** and **`@DynamicUpdate`**; and a resolution to instances of the Java **`OffsetDateTime`**, **`ZonedDateTime`** and **`OffsetTime`** classes, annotated with **`@TimeZoneStorage(TimeZoneStorageType.COLUMN)`**, that had silently lost their values. Further details on this release may be found in the [release notes](https://github.com/hibernate/hibernate-orm/releases/tag/8.0.0.CR3).

#### JBang

The release of [JBang](https://www.jbang.dev/) 0.145.0 provides bug fixes, documentation improvements, dependency upgrades and new features such as: improvements to the installation process that is now tied to the GitHub release as opposed to the **`main`** branch; and a move from [Picocli](https://picocli.info/) to [aesh](https://github.com/aeshell/aesh/blob/master/README.asciidoc) for the **`cli`** initialization template and **`README`** example. More details on this release may be found in the [release notes](https://github.com/jbangdev/jbang/releases/tag/v0.145.0).

#### Yupiik

The release of [Yupiik BundleBee](https://www.yupiik.io/bundlebee/) 2.0.0, a light Java Kubernetes package manager, delivers bug fixes, dependency upgrades and new features such as: a new **`PolarisHelmIT`** class to support [Polaris Helm](https://github.com/FairwindsOps/polaris/blob/master/README.md) charts; alignment with Yupiik Fusion 1.3.0; and removal of the Sonatype OSS Index and Audit Workflow. Further details on this release may be found in the [release notes](https://github.com/yupiik/bundlebee/releases/tag/bundlebee-2.0.0).

Similarly, the release of [Yupiik Fusion](https://www.yupiik.io/fusion/) 1.3.0, a framework that provides a light Java framework and Graal Native, ships with bug fixes, documentation improvements, dependency upgrades and new features such as: support for basic authentication in the [Kubernetes Java Client](https://github.com/kubernetes-client/java/blob/master/README.md); and a new **`Jws`** class that shares raw JWS cryptography without the need for JWT claim enrichment or payload serialization. More details on this release may be found in the [release notes](https://github.com/yupiik/fusion/releases/tag/fusion-1.3.0).

## About the Author

#### **Michael Redlich**
