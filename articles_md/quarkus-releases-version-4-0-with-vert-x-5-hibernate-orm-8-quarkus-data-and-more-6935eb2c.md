---
title: "Quarkus Releases Version 4.0 with Vert.x 5, Hibernate ORM 8, Quarkus Data, and More"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/news/2026/12/quarkus-4-0/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Diogo Carleto"
published: "2026-12-11"
fetched_at: "2026-12-14T14:33:19+00:00"
tags: ["quarkus 4 0", "Development", "Architecture & Design", "Java", "Quarkus", "Cloud-Native", "Web Development"]
---

# Quarkus Releases Version 4.0 with Vert.x 5, Hibernate ORM 8, Quarkus Data, and More

_Original: https://www.infoq.com/news/2026/12/quarkus-4-0/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [News](https://www.infoq.com/news) Quarkus Releases Version 4.0 with Vert.x 5, Hibernate ORM 8, Quarkus Data, and More

[Java](https://www.infoq.com/java/)

[QCon AI New York (Dec 15–16): Production AI lessons from senior engineers.](https://newyork.qcon.ai/?utm_source=infoq&utm_medium=referral&utm_campaign=infoqyellowbox_qainy26 )

Dec 11, 2026 4 min read

by

- [Diogo Carleto](https://www.infoq.com/profile/Diogo-Carleto/)

#### Follow us on

The Quarkus team has [released](https://quarkus.io/blog/quarkus-4-0-released/) Quarkus 4.0, which raises the minimum Java version to 21, moves the networking layer to [Eclipse Vert.x 5](https://vertx.io/blog/whats-new-in-vert-x-5) and [Netty 4.2](https://github.com/netty/netty/wiki/Netty-4.2-Migration-Guide), and upgrades [Jackson to 3](https://github.com/FasterXML/jackson/blob/main/jackson3/MIGRATING_TO_JACKSON_3.md), [CDI 5.0](https://jakarta.ee/specifications/cdi/5.0/), and [Hibernate ORM 8](https://docs.hibernate.org/orm/8.0/whats-new/). It also introduces [Quarkus Data](https://quarkus.io/guides/quarkus-data-hibernate-getting-started), HTTP/3 support, an Observability dashboard in the Dev UI, and more.

Quarkus 4.0 is the first major version since Quarkus 3.0, which was released in April 2023 and [previously covered](https://www.infoq.com/news/2023/05/quarkus-improves-cloud-native/) by InfoQ. In the announcement, Guillaume Smet describes the new version as "two years in the making, including planning and preparation". It includes breaking changes, detailed in a [migration guide](https://github.com/quarkusio/quarkus/wiki/Migration-Guide-4.0).

The first change concerns the Java baseline: Java 21 is now the minimum version, and Java 25 is the recommended one. Clement Escoffier, Quarkus project co-lead, explained the reasons for the new baseline in a [post](https://quarkus.io/blog/java21/) published before the release:

> Jakarta EE 12 sets Java 21 as the platform baseline. Each spec can decide to stay on 17, but none can go higher than 21. If Quarkus 4 started at 17, we'd need a mid-lifecycle bump to adopt these specs. That's exactly what we want to avoid.

The networking layer now runs on Vert.x 5 and Netty 4.2. Quarkus hides most of the changes from applications, although code that calls the Vert.x APIs directly may break, as callbacks have been removed in favor of `Future`. It is important to note that the gRPC extension is now based on the Vert.x gRPC stack.

Quarkus 4.0 also upgrades from Jackson 2 to Jackson 3, a change that the announcement describes as "very likely to affect applications moving to Quarkus 4". The core and databind packages have been renamed from `com.fasterxml.jackson` to `tools.jackson`, while the annotations keep their package. The customizer API has also changed, as the migration guide shows:

```java

// Jackson 2
@Singleton
public class MyCustomizer implements ObjectMapperCustomizer {
    public void customize(ObjectMapper mapper) {
        mapper.enable(SerializationFeature.INDENT_OUTPUT);
    }
}

// Jackson 3
@Singleton
public class MyCustomizer implements JsonMapperBuilderCustomizer {
    public void customize(JsonMapper.Builder builder) {
        builder.enable(SerializationFeature.INDENT_OUTPUT);
    }
}
```

Beyond the upgrades, Quarkus 4.0 introduces Quarkus Data, an extension that aims to combine the simplicity of Panache with Jakarta Data repositories and type-safe queries. Repositories are interfaces whose queries are validated at compile time, as in the following snippet:

```java

@Entity
public class Book extends RecordEntity {
    public String title;
    public String isbn;
    public BigDecimal currentPrice;

    public interface Repo extends RecordRepository {
        @Find
        List findByTitle(String title);

        @Query("where currentPrice < :maxPrice order by title")
        List cheaperThan(BigDecimal maxPrice);
    }
}
```

It is important to note that the documentation marks Quarkus Data as experimental and that it cannot be used together with the classic Panache extensions.

Quarkus Data builds on Hibernate ORM 8.0, which is not final yet, as it is still waiting for the final Jakarta Persistence 4.0 and Jakarta Data 1.1 specifications. In the meantime, Quarkus 4.0 ships the 8.0.0.CR2 candidate release.

Another new extension, [quarkus-http3](https://quarkus.io/guides/http3-reference), brings HTTP/3 support. The HTTP server then serves HTTP/3 on the same port as HTTPS and advertises it through the`Alt-Svc` header, while the REST Client can opt in by setting `quarkus.rest-client.http3=true`. According to the reference guide, the support is experimental and requires TLS.

Blocking REST endpoints can now run on virtual threads without annotating each of them with ` @RunOnVirtualThread`, through a single [build-time property](https://quarkus.io/guides/rest-virtual-threads):

```java

quarkus.rest.blocking.signatures.execution.mode=virtual-thread
```

Endpoints with a non-blocking signature still run on the event loop.

On the observability side, the new [quarkus-observation](https://quarkus.io/guides/telemetry-micrometer-observation) extension integrates the Micrometer Observation API, which aims to let developers instrument code once and obtain both metrics and traces. Annotating a CDI bean method with `@Observed` produces a trace span and a timer metric on each invocation:

```java


@ApplicationScoped
public class GreetingService {

    @Observed
    public String greet(String name) {
        return "Hello, " + name;
    }
}
```

The Dev UI also gains an Observability section, which displays traces and metrics in dev mode without any configuration and allows the data to be exported in CSV format.

![](https://imgopt.infoq.com/fit-in/3000x4000/filters:quality(85)/filters:no_upscale()/news/2026/12/quarkus-4-0/en/resources/image1-1796995934069.png)

(Image taken from [quarkus.io](https://quarkus.io/blog/quarkus-4-0-released/))

Several OpenTelemetry defaults have also changed. Metrics and logs are now enabled by default; the default OTLP protocol is `http/protobuf`, and, outside dev mode, 10% of traces are sampled instead of 100%. The previous protocol and sampling can be restored through configuration:

```

quarkus.otel.exporter.otlp.protocol=grpc
quarkus.otel.exporter.otlp.endpoint=http://localhost:4317
quarkus.otel.traces.sampler=parentbased_always_on
```

Existing applications can be updated with the`quarkus update` command, which applies [OpenRewrite](https://docs.openrewrite.org) recipes to the project:

```

quarkus update --stream=4.0
```

Teams that need more time to upgrade can stay on Quarkus 3.40 LTS, which, according to the announcement, will receive fixes until the end of September 2027.

More details about Quarkus 4.0 are available in the [release notes](https://github.com/quarkusio/quarkus/releases/tag/4.0.1) and the migration guide.

## About the Author

#### **Diogo Carleto**
