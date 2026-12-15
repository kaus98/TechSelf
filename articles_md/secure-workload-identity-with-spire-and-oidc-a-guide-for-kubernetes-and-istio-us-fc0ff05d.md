---
title: "Secure Workload Identity with SPIRE and OIDC: A Guide for Kubernetes and Istio Users - Indeed Engineering Blog"
source: "Indeed Engineering"
source_id: "indeed-engineering"
category: "company"
url: "https://engineering.indeedblog.com/blog/2024/07/workload-identity-with-spire-oidc-for-k8s-istio/"
author: "Nikhil Arora"
published: "2024-07-03"
fetched_at: "2026-12-15T06:10:14+00:00"
tags: []
---

# Secure Workload Identity with SPIRE and OIDC: A Guide for Kubernetes and Istio Users - Indeed Engineering Blog

_Original: https://engineering.indeedblog.com/blog/2024/07/workload-identity-with-spire-oidc-for-k8s-istio/_

This blog is for engineering teams, architects, and leaders responsible for defining and implementing a workload identity platform and access controls rooted in Zero Trust principles to mitigate the risks from compromised services. It is relevant for companies using Kubernetes to manage workloads, using Istio for service mesh, and aiming to define identities in a way that aligns with internal standards, free from platform-specific constraints. Specifically, we’ll discuss Indeed’s solution for third-party authentication, opinionated best practices, and challenges faced. It is not practical to share all the alternatives, trade-offs and engineering insights supporting our decisions; we want to share design choices and implementation details that can accelerate decision making and problem solving for others in similar situations.

Passwords are a tale as old as ancient civilizations. Modern systems routinely rely on API key & ID pairs (analogous to username and passwords) to access other systems. These API keys in theory are complex, managed by developers, and stored securely. The reality is more complicated. We all have heard stories of passwords hiding in plain sight, unencrypted, in code repositories, in log messages, in headers, in terminal history, wherever it’s convenient to just get the job done. Rotating old API keys can even be scarier. Who knows if keys have been shared, how many times they have been shared, and where all they have been shared? Did Alice delete the old API key? Was the new API key deployed everywhere!?

So what’s the solution? Step 1: Articulate and measure the problem. At Indeed, we embody our core value of being data-driven. Through our analysis, we recognized the risk posed by compromised credentials used by services. Our data revealed that half of our AWS IAM keys have access to some type of restricted data. We observed shared API keys being used across a wide range of our workloads. We discovered roughly eight times as many stored secrets as there are unique keys in all of our major authorization systems. This indicates a significant duplication of secrets, though we have not yet determined the exact scale of this duplication. Step 2: Implement a solution that works for Indeed’s heterogeneous workloads across third-party SaaS cloud vendors and Indeed’s own (first-party) apps.

![Image showing API keys from a shared vault being used to access resources in multiple cloud providers](https://engblogs.wpenginepowered.com/wp-content/uploads/2024/07/image3.png)

The starting point is to build an identity platform capable of provisioning **temporary, verifiable, attestable, unique, and cryptographically secure** **workload credentials** for access to third-party systems like Confluent Cloud and AWS, and first-party services as well. Indeed promotes responsible use of Open Source Software and dedicated platforms with clear responsibilities leveraging industry standards to solve common problems. Our workload identity platform is built on [SPIRE](https://spiffe.io/docs/latest/spire-about/), embracing open standards like [SPIFFE](https://spiffe.io/), [OAuth 2.0](https://oauth.net/2/) and [OIDC](https://openid.net/) to provide managed identities in [x509 PKI Certificate](https://github.com/spiffe/spiffe/blob/main/standards/X509-SVID.md) or [JSON Web Tokens](https://jwt.io/introduction) standards.

[SPIRE is a PKI project](https://www.cncf.io/projects/spire/) that graduated from the [Cloud Native Computing Foundation](https://www.cncf.io/). SPIRE is open source, [widely used](https://spiffe.io/docs/latest/spire-about/case-studies/) in the industry and has a vibrant and active community of engineers. SPIRE can be deployed in a scalable and resilient manner and has been operating reliably at scale in production at Indeed for over a year now. SPIRE-issued x509 identities are used in our Istio service mesh for mTLS, and JWT identities are used to enable OIDC-based federated access with [Confluent](https://docs.confluent.io/cloud/current/access-management/authenticate/oauth/overview.html) and[AWS](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers.html#id_roles_providers_iam) resources.

## Istio Opinions

Adopting Istio to replace our legacy service mesh created conflicts with certain SPIRE configurations already in production.

### SPIFFE Format

We debated the granularity and uniqueness of identities suitable to represent an Indeed application. In this context *identity* refers to the subject, i.e., the SPIFFE ID of a workload. The discussion revolved around the SPIFFE template and its constituent parts, e.g.:

```
spiffe://<trust_domain>/<scheduling_platform>/<environment>/ns/<namespace>/sa/<service-account>
```

However, Istio is [highly opinionated](https://istio.io/latest/docs/ops/integrations/spire/#option-2-manual-registration) about the SPIFFE ID format a workload must have:

```
spiffe://<trust.domain>/ns/<namespace>/sa/<service-account>
```

![An image showing a cautionary note on workload ID formatting from the Istio / SPIRE documentation](https://engblogs.wpenginepowered.com/wp-content/uploads/2024/07/image4.png)

This is a known problem that is still open with Istio: [Customizing SPIFFE ID format if using an external SPIFFE-compliant SDS should be supported · Issue #43105 · istio/istio · GitHub](https://github.com/istio/istio/issues/43105)

If you have a SPIRE deployment already in production with a different SPIFFE ID format for your Kubernetes workloads, be aware of Istio requirements. Updating the subject of your workloads is not trivial. While it’s only a configuration change in SPIRE, the subject likely appears wherever access control and authorization rules are defined for your workloads.

### SPIRE Agent Socket Name

Istio requires SPIRE Agent APIs be available on the */var/run/secrets/workload-spiffe-uds/socket* Unix domain socket only—another (unnecessary) [Istio opinion](https://github.com/istio/istio/blob/c8d5b492e7d6305b1da503a39025c468378c22a0/pkg/security/security.go#L49) that affects the entirety of the platform and will require careful planning to accommodate. Since we already had SPIRE in production, we used K8s to mount our socket path to */var/run/secrets/workload-spiffe-uds* and only had to update the file name from *agent.socket* to *socket*. We made the practical choice of temporarily disabling mTLS in the mesh and rolling out our SPIRE Agent socket name changes one cluster at a time, as it affected the [proxy SDS (Secret Discovery Service](https://www.envoyproxy.io/docs/envoy/latest/configuration/security/secret#secret-discovery-service-sds)) configuration as well. During this time, our mesh was only protected by the network perimeter behind the VPN. After both SPIRE Agent and service mesh SDS configuration were updated, mTLS was turned back on.

## SPIRE Architecture

### Topology and Trust Domain

At Indeed, we manage a single trust domain in SPIRE deployed in a [nested topology](https://spiffe.io/docs/latest/planning/scaling_spire/#nested-spire). We run multiple SPIRE Servers in each Kubernetes cluster for redundancy. SPIRE Servers in each cluster have a [common datastore](https://spiffe.io/docs/latest/planning/scaling_spire/#spire-servers-in-high-availability-mode) for synchronization. There’s one root SPIRE CA deployed in a special cluster reserved for infrastructure services. All other Kubernetes clusters have their own intermediate SPIRE CAs with the root CA as their upstream authority.

![An image showing an example of a nested SPIRE deployment](https://engblogs.wpenginepowered.com/wp-content/uploads/2024/07/image2.png)

*A*and*N* represent cardinality and any number greater than 1 is suitable. The cardinality for *M* is the number of nodes in the cluster, as each node has its own instance of SPIRE Agent.

This topology is scalable, performant and resilient. A single Spire Server can go down in any cluster without any outage. All SPIRE Servers in a cluster going down only affects workloads in that cluster. Each SPIRE component in each cluster can be configured and tuned separately. SPIRE configures each Server with its own CA signing keys. That’s also desirable from a security perspective, as any compromised SPIRE Server private keys are not used elsewhere.

We use a unified trust domain for all our workloads in production and non-production environments (excluding local development). A single trust domain is easier to reason about and maintain. Namespace naming conventions at Indeed typically include environment names in the namespace and that provides sufficient logical separation from an operational and security perspective. E.g., we treat metrics from *spire–dev* namespace differently to those from *spire–prod*. We help our developer teams understand that they can use variations in namespace and service account to create different permission boundaries for similar workloads in different environments.

### SPIRE Performance and Deployment Tuning: Lessons from Production

Through our experience running various SPIRE components across a fleet of 3000 pods, we discovered some Kubernetes configurations that keep our platform stable even as nodes and pods come and go. These settings were also influenced by stress testing of our SPIRE platform by scheduling thousands of workloads in a limited amount of time and observing how our platform behaved during major upgrades. Here are some settings we recommend:

1. Set the criticality of the SPIRE components to minimize eviction. *“*priorityClassName: XXXX*”* for SPIRE Server and Agent.
  - Kubernetes has a hard limit of 110 pods per node. We need to guarantee that the SPIRE Agent gets scheduled on each node. It’s a runtime requirement for all pods. Secondly, we want to prevent pre-emption for core SPIRE components as much as possible. Without priorityClassName Kubernetes will default to priority of zero or globalDefault. This setting must be set explicitly and high enough to ensure scheduling of SPIRE Agents on each node.
2. Set resource request/limits for ephemeral storage for SPIRE Agent. We observed SPIRE Agent pod evictions related to disk pressure on the node. Our solution was to explicitly set both *“*requests/limits*”* to *“*ephemeral-storage: XXXMi*”* to prevent the SPIRE Agent from being evicted.
3. Leverage vertical pod autoscaling (VPA) for SPIRE components (Servers, Registrars, and Agents). SPIRE runs in a myriad of clusters with unique and varying performance characteristics. Our performance testing revealed the CPU and memory upper bounds we can expect. But overallocation for the worst case is costly and inefficient. With VPA we are able to set CPU *“*minAllowed*”* to *“*15m*”*, i.e., 0.015 CPU for SPIRE components! The max was based on observations during performance testing.
  - Note that *“*updatePolicy*”* for SPIRE Agents was set to *“*updateMode: Initial*”*. This is to prevent evictions from VPA updates. We made a conscious choice to minimize SPIRE Agent disruption from VPA changes and apply VPA policies during expected SPIRE Agent restarts due to node upgrades, scheduled deployments, etc.
  - “updateMode: Auto*”* is in use for all other SPIRE components.
4. Since SPIRE Agents are configured as *“*DaemonSet*”* we also set our *“*updateStrategy*”* to *“*type: RollingUpdate*”* with *“*rollingUpdate*”* set to *“*maxUnavailable: 5*”*. This slows the rollout of SPIRE Agents in a cluster but also ensures a large majority of the nodes in the cluster are being served by SPIRE as expected.

### SPIRE Signing Keys and KeyManager Configuration

If your workload requires a [JWT](https://github.com/spiffe/spiffe/blob/main/standards/JWT-SVID.md) SPIFFE Verifiable Identity Document ([SVID](https://github.com/spiffe/spiffe/blob/main/standards/SPIFFE.md#3-the-spiffe-verifiable-identity-document)), it is highly likely you’ll need a stable, predictable number of signing keys in use across all SPIRE Servers. It is important to note:

1. Each Spire Server has a separate and unique x509 and JWT key pair for signing.
2. The in-memory KeyManager results in new x509 and JWT signing keys generated upon every restart.
3. SPIRE doesn’t have the option to use the SQL Datastore as a KeyManager also.

We [encountered issues](https://github.com/spiffe/spire/issues/4622#issuecomment-1799550581) in using AWS EBS/EFS CSI as persistent volumes and thus couldn’t use the [disk KeyManager plugin](https://github.com/spiffe/spire/blob/v1.9.5/doc/plugin_server_keymanager_disk.md). We helped [enhance the built-in AWS KMS KeyManager plugin](https://github.com/spiffe/spire/issues/4375) so there’s an option for persistent key store without relying on persistent volumes for Spire Server pods. We found the [AWS KMS KeyManager](https://github.com/spiffe/spire/blob/v1.9.5/doc/plugin_server_keymanager_aws_kms.md) to be reliable.

Given *M* total SPIRE Servers, the number of JWT signing keys *K* in the [JSON Web Key Sets](https://auth0.com/docs/secure/tokens/json-web-tokens/json-web-key-sets) is: M <= K <= 2 * M. It is possible a SPIRE Server has an active JWT signing key that’s used for signing and verification and another unexpired key that’s used for verification only.

### SPIRE as OAuth Identity Server

#### OIDC Discovery Provider

SPIRE can be integrated as an Identity Server in the OAuth flow. The use of [SPIRE OIDC Discovery Provider](https://github.com/spiffe/spire/blob/main/support/oidc-discovery-provider/README.md) further allows for federation based on SPIRE JWT SVIDs. We initially deployed the SPIRE OIDC Provider to all Spire Servers including Root and Intermediate CAs. Querying the Provider would return a varying number of public JWT signing keys! Our current strategy is to enable and serve the SPIRE OIDC Discovery Provider from the Root CAs only. We find the Root SPIRE CAs in a nested topology to be an accurate source for the full trust bundle (including all JWT signing keys being used in the entire SPIRE Server fleet).

#### CredentialComposer Plugin

SPIRE Server supports [many customization plugins](https://spiffe.io/docs/latest/planning/extending/). There’s also a [plugin that can modify the claims in a JWT SVID](https://github.com/spiffe/spire-plugin-sdk/blob/a2e5ba68e76045c0ca332264af935ea8c3a59f99/proto/spire/plugin/server/credentialcomposer/v1/credentialcomposer.proto#L52) as needed. At Indeed, we implement a custom plugin that looks up a workload’s metadata and translates that into additional claims as needed. Our approach to federation with AWS is based on [passing session tags using AssumeRoleWithWebIdentity](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_session-tags.html#id_session-tags_adding-assume-role-idp). We tag AWS resources storing sensitive data and manage which workload has access to which tags in internal systems. The custom plugin looks up the appropriate session tags for a workload and adds them to the JWT SVID.

![An image showing how a K8s workload uses SPIRE OAuth to access an S3 bucket with a custom JWT](https://engblogs.wpenginepowered.com/wp-content/uploads/2024/07/image1.png)

The workload’s final access is the combination of the IAM Policy attached to the IAM Role and additional session tags the workload was granted. The IAM Role itself doesn’t need to be tagged.

The [SPIFFE Helper](https://spiffe.io/docs/latest/deploying/svids/#using-the-spiffe-helper-utility) utility runs as a sidecar to request, refresh, and store the JWT SVID at a fixed location on the workload pod.

## Third-party Federation Using OIDC

At Indeed, popular Confluent and AWS technologies are used to store most of our critical data. Most of our workloads also access data in both clouds. It is important for us to implement federation with both successfully from the beginning. The details for enabling and configuring OIDC are well documented for both [AWS](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_oidc.html) and [Confluent](https://docs.confluent.io/cloud/current/access-management/authenticate/oauth/overview.html). Next we’ll cover how our experience differed for both vendors and lessons learned. It is fair to say that there were significant differences and nothing should be taken for granted, as you’ll see.

### Opaque Limits on Keys Accepted in JWKS, and Too Many JWT Signing Keys

We discussed earlier that each Spire Server has its own unique JWT signing key pair and that the maximum number of signing keys is twice the number of SPIRE CA servers. One drawback of a nested topology scaled for fault tolerance is that there are many SPIRE CAs. So, given *M* SPIRE Server per *N* K8s cluster, there can be *2 * M * N* JWT signing keys in the JSON Web Key Set (JWKS).

In the early phases of development, we saw the verification of the SPIRE JWT failed in both Confluent and AWS. Our proof of concept, which had used a single SPIRE CA server in a test trust domain, had worked. We investigated more and figured that AWS accepts ~100 signing keys and Confluent only a handful. Neither documents the limit anywhere, which made the whole process more difficult. We were able to work with Confluent to increase the soft limit to something more reasonable. The AWS limit remains the same.

We have this issue open with the SPIRE community as well. [SPIRE deployments of more than a few servers can create more keys in JWKS than OIDC federating system supports · Issue #4699 · spiffe/spire · GitHub](https://github.com/spiffe/spire/issues/4699)

While nested topologies are great for high availability, there’s a real risk that federation can fail based on arbitrary limits on signing keys supported by the federating system. SPIRE could benefit from providing a mechanism where the number of SPIRE instances can scale, but the number of JWT signing keys are fixed, i.e. be able to logically group Spire Servers that use the same key material.

### OIDC Configuration

When configuring the OIDC Provider in AWS, the [thumbprint for the top level certificate](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc_verify-thumbprint.html) used in signing the OIDC endpoint is required. Confluent doesn’t require any such configuration. Our SPIRE OIDC server endpoint has a certificate issued by Let’s Encrypt. Confluent implicitly trusts globally trusted CAs. AWS requires that the thumbprint be set. This is challenging as Let’s Encrypt recently truncated the chain and has also shortened the duration of the new top-level Intermediate CA. You must define a process or automation to update the OIDC configuration in AWS before the signing CA for the OIDC server itself rotates.

Note: This is different from the JWT signing key pair used to sign the JWT and subsequently used in JWT verification.

#### Confluent Identity Pool vs. AWS IAM Role

In the context of OIDC, [Confluent identity pools](https://docs.confluent.io/cloud/current/access-management/authenticate/oauth/identity-pools.html) and [AWS IAM roles](https://docs.aws.amazon.com/IAM/latest/UserGuide/id.html#id_iam-roles) are used for managing permissions, but have different implementations. We’ll look at some key differences.

##### Audience Claim

It is worth noting that AWS expects [*Audience(s)*to be set per OIDC provider](https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_providers_create_oidc.html). Confluent expects the *aud* claim to be [defined in each identity pool](https://docs.confluent.io/cloud/current/access-management/authenticate/oauth/best-practices.html#use-identity-pool-filters). The difference is that in AWS, the audience claim is tied to the Issuer relationship itself, so there’s no need for an audience check in the trust policy for an IAM Role. Confluent expects Identity Pool filters to explicitly verify the issuer, audience, etc.

##### Trusting OIDC Providers

A Confluent Identity Pool trusts a single OIDC Provider only. The [Confluent documentation for identity pool](https://docs.confluent.io/cloud/current/access-management/authenticate/oauth/identity-pools.html#supported-common-expression-language-cel-filters) may lead you to believe otherwise by supporting filter expressions like *“**claims.iss in [“google”, “okta”]**”*, but an identity pool is bound to one OIDC Provider. AWS IAM Roles, on the other hand, rely on [trust policies](https://aws.amazon.com/blogs/security/how-to-use-trust-policies-with-iam-roles/) which can be configured to trust multiple OIDC Providers by repeating the [principal block](https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_grammar.html#policies-grammar-notes). This matters when thinking about migrating to new OIDC Providers or running multiple Identity Providers in your organization.

##### Size Limits

AWS IAM Roles have a limitation on the size of the trust policy, and Confluent has a limit on the size of the filter. Work with the vendor to understand the hard limits and soft limits for your company. It is better to know these limits ahead of time as that can influence the design of the trust policy and the workload identity format itself.

### SDK and Standards Maturity

AWS has a mature and well documented [credential provider chain](https://docs.aws.amazon.com/sdkref/latest/guide/standardized-credentials.html). It walks a developer through what SDK configuration is needed so that the OAuth JWT will be automatically located and used in a call to [AssumeRoleWithWebIdentity](https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRoleWithWebIdentity.html) inside the client application. A few properly configured environment variables and a credential file containing the JWT are all that’s needed for the AWS SDK to automatically exchange it for an STS credential with Role assumption. No additional logic is needed when the credential file containing the JWT is automatically refreshed.

Confluent Kafka Simple Authentication and Security Layer ([SASL](https://developer.confluent.io/courses/security/authentication-ssl-and-sasl-ssl/?_gl=1*1qzrpcn*_ga*MTMzNzU2OTM5Ni4xNzA5MDc4OTAy*_ga_D2D3EGKSGD*MTcxNjU4MDQ0My4xNy4wLjE3MTY1ODA0NDMuNjAuMC4w&_ga=2.242659522.1176908876.1716467578-1337569396.1709078902#enabling-sasl-ssl-for-kafka)) libraries provide interfaces that have to be implemented in multiple languages for the JWT to be located, refreshed and made available for use.

The biggest issue we’ve faced so far in our journey was the least expected: [CredentialComposer plugin serializes integer claims as float · Issue #4982 · spiffe/spire · GitHub](https://github.com/spiffe/spire/issues/4982). The SPIRE credential composer plugin converts timestamp fields from integer to float. This led AWS STS to reject the JWT due to invalid data type for the *iat* and *exp* claims. Confluent, on the other hand, had no problem validating and verifying the JWT. The JWT spec defines timestamps to be numeric types, and both integer and float are valid types. We got stuck between poor data type handling in SPIRE and AWS STS aversion to fixing the issue on their end and bringing their JWT validation up to spec. A [tactical fix](https://github.com/spiffe/spire/pull/5115) was pushed by Indeed so SPIRE JWT SVIDS will be accepted by AWS.

## Conclusion

Adopting SPIRE as your OIDC Provider with major cloud vendors allows you to specify identities independently of vendor-specific naming schemes and manage them centrally. This approach provides a consistent view of each workload, benefiting compliance, governance, and auditing efforts within the company.

If you are pushing for the latest and greatest in SPIRE architecture and security standards, be prepared to overcome gaps on behalf of SPIRE or the federating system. While no system is perfect, the problems SPIRE already solves, it solves well. A highly available SPIRE deployment as an OIDC provider is a road less traveled, and we are excited to make things better wherever we can and share our learnings for everyone’s benefit. We hope this guide accelerates your journey for embracing secure workload identity in your organization.
