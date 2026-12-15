---
title: "Netflix Previews ja, a Terminal Development Environment for Java Modules, Maven, and Gradle"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/news/2026/12/netflix-ja-java-module-toolchain/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "A N M Bazlur Rahman"
published: "2026-12-14"
fetched_at: "2026-12-15T11:08:15+00:00"
tags: ["netflix ja java module toolchain", "Development", "Java", "Java 9 Modules", "Maven"]
---

# Netflix Previews ja, a Terminal Development Environment for Java Modules, Maven, and Gradle

_Original: https://www.infoq.com/news/2026/12/netflix-ja-java-module-toolchain/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [News](https://www.infoq.com/news) Netflix Previews ja, a Terminal Development Environment for Java Modules, Maven, and Gradle

[Java](https://www.infoq.com/java/)

[QCon AI Boston (July 8-9, 2027): The AI prototype worked. What happens in production?](https://boston.qcon.ai/?utm_source=infoq&utm_medium=referral&utm_campaign=infoqyellowbox_qaiboston27 )

Dec 14, 2026 2 min read

by

- [A N M Bazlur Rahman](https://www.infoq.com/profile/A-N-M-Bazlur-Rahman/)

#### Follow us on

Netflix announced a preview of [ja](https://github.com/Netflix/ja) on September 18, a terminal development environment for Java built from small composable tools. It works with module, Maven, and Gradle projects. For module projects, it treats the Java [module descriptor](https://openjdk.org/jeps/261) as the complete description of a project and can build, test, and distribute applications directly from `module-info.java`. It orchestrates four standalone tools: [jig](https://github.com/Netflix/jig), [jfmt](https://github.com/Netflix/jfmt), [jist](https://github.com/Netflix/jist), and [jdocserver](https://github.com/Netflix/jdocserver). The preview is Apache-2.0 licensed and requires JDK 25 or later. The announcement, by Danny Thomas of Netflix's JVM Ecosystem Team, targets both developers and coding agents.

Netflix says IDEs have long covered formatting, navigation, and documentation, so Java has had little need for small command line tools. Coding agents expose the gap, because they often struggle to locate dependencies, documentation, and sources. In a module project, ja puts dependency versions beside the `requires` directives as trailing comments, and carries module metadata in documentation tags:

```java

/**
 * @mainClass com.example.application.Main
 */
module com.example.application {
    requires com.example.framework; // @1.2.3
}
```

The descriptor is still valid Java, and ja reads the version and main class from the comments.

The underlying tools can be used without ja. jig resolves module versions, compiles, assembles, and bridges to Maven repositories through a module proxy. jfmt formats source using the Code Conventions for the Java Programming Language, adapted for modern Java. jist searches symbols and sources without indexing, LSPs, or MCPs, and its README lists usage, caller, and callee searches and streaming JSON output for other tools. jdocserver serves API documentation locally. They implement [`Tool`](https://docs.oracle.com/en/java/javase/25/docs/api/java.compiler/javax/tools/Tool.html) or [`ToolProvider`](https://docs.oracle.com/en/java/javase/25/docs/api/java.base/java/util/spi/ToolProvider.html), so they run in process from a JDK.

Existing repositories are the harder problem for module-first builds. Netflix reports that a survey of the 1,000 most popular Maven Central artifacts found 232 with explicit module definitions, 248 with declared automatic module names, and 520 with neither. It proposes a canonical coordinate that pairs a verified Maven namespace with the full module name, such as `pkg:maven/com.netflix/com.netflix.tools.ja`. For the rest, jig infers coordinates from module names and bundles aliases for popular modules.

ja also moves access authorization into the descriptor, in preparation for [Integrity by Default](https://openjdk.org/jeps/8305968). A library records the access it needs, for example `@enableFinalFieldMutation com.example.framework`, and the consuming application must explicitly authorize it by declaring the same tag, either by hand or through the corresponding `ja require` option. [JEP 500](https://openjdk.org/jeps/500), delivered in JDK 26, introduced default warnings for unauthorized reflective mutation of final fields, ahead of stricter enforcement in a future release. These tags are ja's own convention, not a JDK feature. Per Netflix, resolution fails if the authorization is missing. Resolved binary dependencies are hashed in a `module-info.hash` file, and later resolution rejects an artifact that has changed.

The tools are in preview. By default the installer creates a ja-enabled development JDK and leaves the source JDK unchanged, and a `--standalone` option adds only the `ja` command to an existing JDK. jist matches literal names and qualified prefixes, and offers regular-expression searches over declaration names, but no fuzzy ranking or typo correction. Netflix asks library authors to avoid split packages and publish explicit modules, and collects feedback in the ja GitHub Discussions.

## About the Author

#### **A N M Bazlur Rahman**
