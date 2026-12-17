---
title: "Private analytics via zero-trust aggregation"
source: "Google Research Blog"
source_id: "google-research-blog"
category: "company"
url: "https://research.google/blog/private-analytics-via-zero-trust-aggregation/"
author: ""
published: "2026-05-27"
fetched_at: "2026-12-16T20:36:28+00:00"
tags: []
---

# Private analytics via zero-trust aggregation

_Original: https://research.google/blog/private-analytics-via-zero-trust-aggregation/_

![Private analytics via zero-trust aggregation](https://storage.googleapis.com/gweb-research2023-media/original_images/Private_analytics_via_zero-trust_aggregation_hero_1.png)

May 27, 2026

Adrià Gascón, Staff Research Scientist, Google Research, and Mariana Raykova, Senior Staff Research Scientist, Google

We introduce a private analytics solution which leverages a new cryptographic protocol for secure aggregation combined with the transparency properties of TEEs to achieve state-of-the-art privacy and security guarantees.

## Quick links

- Cryptographic aggregation paper

By processing data locally, on-device AI can provide enhanced protection and timely alerts while keeping user information private. For example, Android uses a system called [SafetyCore](https://support.google.com/product-documentation/answer/16001929?hl=en) to provide privacy-preserving on-device features and common infrastructure to protect users from unwanted content. When developing on-device technologies, teams need to understand how well their systems work across millions of individual smartphones, each with unique data distributions, varying hardware constraints, and different user behaviors. To achieve this in a way that reveals only collective trends without revealing individual user data, teams can leverage cryptographic secure aggregation as a key building block. Like all cryptographic protocols, secure aggregation uses advanced mathematical tools to provide its security assurance.

Today, we set a higher bar for efficient cryptographic aggregation in a private analytics service. We follow a zero-trust principle, which aims to reduce trust necessary in any single entity. We achieve this through a new security design that combines cryptographic and hardware protection mechanisms. Our solution leverages a new [cryptographic aggregation](https://dl.acm.org/doi/abs/10.1007/978-3-032-01913-4_9) method that provably guarantees only anonymized, aggregated insights about a population can be obtained by Google. Additionally, [trusted execution environments](https://en.wikipedia.org/wiki/Trusted_execution_environment) (TEEs) are used to provide a strict layer of attestation and transparency.

## The challenge

When models are deployed locally on-device, simply knowing that a model is 'running' isn't enough to understand its behavior, effectiveness, or failure modes. This limits the ability to answer critical questions like:

- Is the model drifting? (e.g., Does a translation model struggle with new slang emerging in a specific region?)

- Are there hidden biases? (e.g., Is an image classifier less accurate under specific lighting conditions common in certain geographic areas?)

- What is the real-world error rate? (e.g., Is a "Smart Reply" feature being ignored because its suggestions are technically correct but socially awkward?)

This is where private analytics becomes the essential bridge, enabling anonymized, aggregated insights about a population without ever revealing individual user content.

Google teams use [federated analytics](https://research.google/blog/federated-analytics-collaborative-data-science-without-data-collection/) for this kind of aggregated, private insight, with [applications](https://research.google/blog/toward-provably-private-insights-into-ai-use/) in Pixel [Recorder](https://play.google.com/store/apps/details?id=com.google.android.apps.recorder&hl=en_US&pli=1), [Gboard](https://play.google.com/store/apps/details?id=com.google.android.inputmethod.latin&hl=en_US), and more. Federated analytics requires a private aggregation route, where the data from individual devices is protected until combined into a sum. Two paradigms have emerged to protect user data in this setting: hardware-based isolation (TEEs) and cryptographic protocols.

## A tale of two protections

The hardware approach centers on TEEs, such as Intel [TDX](https://www.intel.com/content/www/us/en/developer/tools/trust-domain-extensions/overview.html), AMD [SEV-SNP](https://docs.amd.com/v/u/en-US/SEV-SNP-strengthening-vm-isolation-with-integrity-protection-and-more) and others. The core idea is to create a "secure enclave" — essentially a protected slice of the processor and memory that is isolated from the rest of the device. Inside this enclave, data can be decrypted and processed in plaintext, shielded even from a compromised operating system or a malicious hypervisor.

Through a process called attestation, TEEs can compute a hardware-backed cryptographic "fingerprint" of the exact firmware and software state running inside the enclave. For a user or an auditor, attestation offers a verifiable guarantee that the data is being handled by the specific, tamper-proof program they expect, rather than a modified version designed to leak information. Google has deployed TEE-backed [differentially private](https://en.wikipedia.org/wiki/Differential_privacy) aggregation for computing insights into AI systems in the [Pixel Recorder](https://research.google/blog/toward-provably-private-insights-into-ai-use/) app.

However, TEE isolation mechanisms are constantly evolving. Researchers regularly discover [side-channel vulnerabilities](https://en.wikipedia.org/wiki/Side-channel_attack) that can be leveraged by an attacker to either [invalidate TEE guarantees](https://tee.fail/), or application-level specific guarantees [[SNPeek](https://research.google/pubs/snpeek-side-channel-analysis-for-privacy-applications-on-confidential-vms/), [TDXray](https://research.google/pubs/tdxray-microarchitectural-side-channel-analysis-of-intel-tdx-for-real-world-workloads/)]. While the community is working towards hardening existing solutions against known side-channel attacks, new side-channel vulnerabilities are expected to be discovered. Therefore, in an ideal system, data would be protected by multiple layers of security so that even if a TEE’s security model fails, the data is not compromised.

On the other hand, cryptographic protocols rely on mathematical techniques which come with provable guarantees that individual data cannot be reconstructed and the only value that becomes visible is the aggregated, anonymized output. Google has deployed two generations of [secure aggregation](https://research.google/blog/federated-analytics-collaborative-data-science-without-data-collection/) protocols at scale (detailed in the initial [blogpost](https://research.google/pubs/practical-secure-aggregation-for-federated-learning-on-user-held-data/) and [follow-up](https://research.google/blog/distributed-differential-privacy-for-federated-learning/)). However, its widespread use has been limited by the complexity in its requirement that user devices remain online in multiround protocols over extended periods of time.

## Encryption meets isolation

Our [new solution](https://dl.acm.org/doi/abs/10.1007/978-3-032-01913-4_9) introduces a novel cryptographic protocol that allows user devices to securely submit their information in a single, one-shot message, overcoming the barriers of traditional interactive schemes. By enabling a single-message submission, we eliminate the need for devices to remain online for multiple rounds of interaction with a server.

Integrated into Google’s confidential federated analytics system, we combine this higher-efficiency protocol with execution within a TEE to create a multi-layered defense architecture. With this solution, confidentiality no longer relies entirely on hardware protection. The cryptographic layer ensures that individual raw data is never exposed or reconstructed in any server memory — not even within the hardware-protected perimeters. The only time unencrypted data is ever processed off-device is at the final stage, when the data has already been aggregated and anonymized. Furthermore, our solution leverages TEE attestation mechanisms to provide high-assurance, verifiable proof to all participants that the secure aggregation protocol is being executed exactly as intended, i.e., by compiling and running correctly publicly available code.

## The cryptographic engine with one-shot efficiency

At its heart, [our cryptographic solution](https://dl.acm.org/doi/abs/10.1007/978-3-032-01913-4_9) is powered by an innovative lattice-based protocol that allows clients to encrypt their data in a way that the resulting ciphertexts can be aggregated while aggregating the underlying messages as well as encryption keys. Now the only thing needed to enable the server to obtain the aggregated values is a decryption key that can only decrypt the aggregated value. To aid with this task we form small committees among the clients that hold hints which help unlock the aggregated value masked with additional differential privacy noise. Clients serve on committees infrequently according to their availability and facilitate the property that any decryption key is shared over a number of parties each one of which protects the confidentiality of the encrypted data.

![Diagram showing a 5-step private data aggregation workflow across One-Shot Clients, a TEE-Protected Aggregator, and Committee Members.](https://storage.googleapis.com/gweb-research2023-media/images/Private_analytics_via_zero-trust_aggregation_.width-1250.png)

*Cryptographic protocol one-shot architecture.*

## Private analytics for SafetyCore

Android System SafetyCore is a [Google system service](https://support.google.com/product-documentation/answer/16001929?hl=en) for Android 9+ devices that provides privacy-preserving on-device support for Android safety features. In the realm of on-device safety, tools like SafetyCore play a critical role. However, for these tools to evolve, developers need to understand their real-world performance — specifically, which threats are being caught and where there are opportunities to further refine detection capabilities, all without ever compromising user privacy.

To bridge this gap, in partnership with the Android SafetyCore team, we’re using our state-of-the-art private analytics solution to improve the accuracy of classifiers and at the same time preserve privacy.

Relying on aggregate privacy-preserving, anonymized insights is essential here; it allows engineers to measure the "true positive" rate of safety models across a diverse global fleet without ever seeing the private, sensitive content that triggered a local alert. By observing these high-level trends, developers can refine model thresholds and deploy updates that better protect the user, ensuring the safety system remains effective against emerging threats while keeping the raw data private and strictly isolated on the device. Android SafetyCore will leverage our zero-trust private analytics to evaluate metadata indicative of the effectiveness of its tools while respecting its privacy commitment that user content stays only on device. We are excited to introduce a technology that aids Android’s broader mission to protect user safety while preserving their privacy.

## Conclusion

Cryptographic techniques for secure computation bring strong security guarantees anchored in mathematical proofs. We showed how to design secure aggregation protocols in ways compatible with deployment in large-scale distributed systems. The resulting solution integrated with existing security mechanisms raises the security bar for private analytics. Going forward we are exploring opportunities to expand the set of computations supported in this model.

## Acknowledgements

*The contents of this blogpost reflect the contributions of many people, including Bruno Alves, Carlos Balduz, Nacho Ballester Tester, James Bell-Clark, Oleg Chernyakhovskiy, Stanislav Chiknavaryan, Jim Choncholas, Stefan Dierauf, Emily Glanz, Shruthi Gorantala, Mira Holford, Mihaela Ion, Artem Lagzdin, Jean-Christophe Lilot, Peter Kairouz, Jonathan Katz, Baiyu Li, Ben Kreuter, Brett McLarnon, Mekhola Mukherjee, Amanda Nascimento, Timon Van Overveldt, Javed Ramjohn,* *Phillipp Schoppmann, Karn Seth, Debora Silva, Rakshita Tandon, and Pierre Tholoniat. We would like to thank Elie Bursztein, Bryant Gipson, Marco Gruteser, Alex Freire, Xavier Llorà, Dan Ramage, David Sehr, and Amanda Walker for their leadership and Corinna Cortes, Brian Roddy, Pankaj Rohatgi, and Eduardo Tejada for their continued support.*

- Labels:
- Security, Privacy and Abuse Prevention

## Quick links

- Cryptographic aggregation paper

×

❮

❯

![Private_analytics_via_zero-trust_aggregation_hero_1](https://storage.googleapis.com/gweb-research2023-media/original_images/Private_analytics_via_zero-trust_aggregation_hero_1.png)
