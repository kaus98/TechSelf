---
title: "Lyft Extends Production Load Testing to Payment Services with Fake Provider"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/news/2026/12/lyft-fake-payment-provider/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Leela Kumili"
published: "2026-12-14"
fetched_at: "2026-12-15T11:08:57+00:00"
tags: ["lyft fake payment provider", "Development", "Architecture & Design", "Software Testing", "Mocking", "Dynamo DB", "AWS", "Distributed Systems", "Load Testing", "payment"]
---

# Lyft Extends Production Load Testing to Payment Services with Fake Provider

_Original: https://www.infoq.com/news/2026/12/lyft-fake-payment-provider/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [News](https://www.infoq.com/news) Lyft Extends Production Load Testing to Payment Services with Fake Provider

[Architecture & Design](https://www.infoq.com/architecture-design/)

[QCon Architect Certification (online, Jan 22): Strengthen how you make & communicate architecture decisions.](https://certification.qconferences.com/architecture?utm_source=infoq&utm_medium=referral&utm_campaign=topblackribbon_qcertification-architecture27 )

Dec 14, 2026 2 min read

by

- [Leela Kumili](https://www.infoq.com/profile/Leela-Kumili/)

#### Follow us on

Lyft has [built a fake payment provider to test payment workflows](https://eng.lyft.com/beyond-test-cards-a-fake-payment-provider-for-testing-at-scale-c69dddadb115), simulate processor failures and retries, and include payment services in production load tests without processing real financial transactions. The implementation extends Lyft's existing payment infrastructure, allowing engineers to validate payment behavior at scale and test new workflows before exposing them to real riders.

Processor-provided test cards typically support scenarios where all payment operations succeed or fail. This makes it difficult to validate intermediate failures, such as a successful authorization followed by a failed capture, a retry, or a refund failure. These scenarios are important in ridesharing, where the final charge can differ from the initial authorization.

The fake provider implements Lyft's existing internal payment-provider interface, which abstracts multiple external processors behind common operations, including tokenization, authorization, increment, capture, charge, refund, and void. The payment router resolves the provider and invokes the corresponding operation without requiring changes to services above the provider layer.

Lyft's engineering team explained the design rationale:

> Because every processor’s response is already translated into one internal representation, the fake doesn’t have to mimic any processor’s API. It only has to produce outcomes our platform already understands.

![](https://imgopt.infoq.com/fit-in/3000x4000/filters:quality(85)/filters:no_upscale()/news/2026/12/lyft-fake-payment-provider/en/resources/1lyftfakeprovider-1795837783714.jpeg)

*Lyft's fake payment provider architecture (Source: [Lyft Blog Post](https://eng.lyft.com/beyond-test-cards-a-fake-payment-provider-for-testing-at-scale-c69dddadb115))*

The implementation uses payment tokens to persist scenario behavior across service boundaries. When a simulated rider adds a fake payment method, the tokenization service decodes its low-value token, which contains the scenario information, and generates a high-value token for subsequent transactions. Follow-up operations retrieve the scenario from the parent authorization, ensuring that captures and refunds retain consistent behavior throughout the payment lifecycle.

Each scenario defines outcomes for individual payment operations through configurable action specifications, including success or failure predicates, response delays, error codes, and retry-specific behavior. The model also supports probabilistic failures, allowing engineers to simulate intermittent processor errors and timeout conditions.

![](https://imgopt.infoq.com/fit-in/3000x4000/filters:quality(85)/filters:no_upscale()/news/2026/12/lyft-fake-payment-provider/en/resources/1Screenshot 2026-11-27 at 7.36.08 PM-1795837783714.png)

Payment scenario execution flow *(Source: [Lyft Blog Post](https://eng.lyft.com/beyond-test-cards-a-fake-payment-provider-for-testing-at-scale-c69dddadb115))*

Access to the fake provider is restricted to simulated users through independent checks, with transactions tagged separately from real payment activity. The implementation also extends Lyft's simulated-rides platform, which previously bypassed payment processing. As the authors explain,

> By provisioning simulated users with a fake card, simulated rides now flow through the entire stack.

Engineers can use simulated riders as production canaries for new payment workflows, selecting failure scenarios such as soft declines or delayed processor responses to validate retry and fallback paths under production load before exposing changes to real customers. Lyft reports that its application tier and datastores scaled under production load, with autoscaling keeping pace without DynamoDB throttling and Aurora PostgreSQL connection pools remaining healthy.

The fake provider does not replace processor sandboxes, as it does not exercise processor-specific request construction, response parsing, or error mapping. Lyft plans to evolve the implementation from a library distributed across multiple repositories into a standalone service with an API for defining scenarios. Future capabilities include processor record-and-replay, asynchronous webhook simulation, additional payment methods, chargeback testing, and simulation of processor rate limits and outages.

## About the Author

#### **Leela Kumili**
