---
title: "AWS Launches Elastic Load Balancing for Envoy with Managed Patching and Nitro Isolation"
source: "InfoQ"
source_id: "infoq"
category: "system-design"
url: "https://www.infoq.com/news/2026/12/elb-envoy-generally-available/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global"
author: "Steef-Jan Wiggers"
published: "2026-12-12"
fetched_at: "2026-12-14T14:30:56+00:00"
tags: ["elb envoy generally available", "Development", "Architecture & Design", "DevOps", "Envoy", "AWS", "Load Balancing", "Containers", "Cloud", "Service Mesh"]
---

# AWS Launches Elastic Load Balancing for Envoy with Managed Patching and Nitro Isolation

_Original: https://www.infoq.com/news/2026/12/elb-envoy-generally-available/?utm_campaign=infoq_content&utm_source=infoq&utm_medium=feed&utm_term=global_

[InfoQ Homepage](https://www.infoq.com/) [News](https://www.infoq.com/news) AWS Launches Elastic Load Balancing for Envoy with Managed Patching and Nitro Isolation

[Cloud](https://www.infoq.com/Cloud/)

[QCon High-Performing Teams Certification (online, Jan 12): Build a clearer operating model for your team.](https://certification.qconferences.com/leadership?utm_source=infoq&utm_medium=referral&utm_campaign=infoqyellowbox_qcertification-teams27  )

Dec 12, 2026 5 min read

by

- [Steef-Jan Wiggers](https://www.infoq.com/profile/Steef%7EJan-Wiggers/)

#### Follow us on

AWS recently announced the [general availability of Elastic Load Balancing for Envoy](https://aws.amazon.com/about-aws/whats-new/2026/11/elastic-load-balancing-for-envoy-generally-available/), a new load balancer type that runs open-source Envoy proxies on dedicated, Nitro-isolated EC2 instances inside a customer's VPC. Teams bring their own Envoy configuration, extensions, and control planes, while AWS takes over scaling, patching, and qualifying new Envoy releases across 14 regions.

The service targets teams that already run Envoy themselves on EC2, in Amazon ECS, or as pods in Amazon EKS, and carry the upgrades, CVE tracking, and multi-AZ capacity planning that come with it. Nishit Sawhney, director and general manager of application services at AWS, called it the company's final pre-re:Invent launch of the year and explained the motivation in a [LinkedIn post](https://www.linkedin.com/feed/update/urn:li:activity:7531735276440780801/):

> Many customers choose Envoy for its extensibility: advanced Layer 7 routing, Wasm and Lua filters, external authorization and processing, and dynamic configuration over xDS. Until now, using those features meant running Envoy yourself.

According to the [documentation](https://docs.aws.amazon.com/elasticloadbalancing/latest/elbproxy/what-is.html), customers create a proxy resource by supplying an Envoy bootstrap YAML file, an optional ZIP archive of supporting files, an Envoy version, an IAM role, at least two subnets in different Availability Zones, and a security group. The service returns a DNS name that resolves to IP addresses in the VPC, and the proxy can also receive configuration from an existing control plane over xDS. The [getting started guide](https://docs.aws.amazon.com/elasticloadbalancing/latest/elbproxy/getting-started.html) creates a proxy running Envoy 1.40 through the new `elb-proxy` CLI namespace:

```

aws elb-proxy create-proxy \
--cli-input-json \
'{
    "name": "my-proxy",
    "type": "envoy",
    "proxyVersion": "1.40",
    "roleArn": "arn:aws:iam::<account-id>:role/<your-proxy-role>",
    "networkConfiguration": {
        "ipConfiguration": {
            "ipAddressingConfiguration": {
                "ipv4Addressability": "internet-facing",
                "ipv6Addressability": "off"
            }
        },
        "vpcConfiguration": {
            "subnets": [
                { "subnetId": "<subnet-id-1>" },
                { "subnetId": "<subnet-id-2>" }
            ],
            "securityGroups": [
                { "securityGroupId": "<security-group-id>" }
            ]
        }
    }
}' \
--configuration configurationFile={configurationBytes@=file:///tmp/config.yaml}
```

AWS draws an explicit line of responsibility. Customers own the correctness of their Envoy configuration, debugging and visibility tooling, and performance tuning, while the service handles load measurement, scaling, high availability, OS patching, and qualification of new Envoy releases. Each load balancer runs on its own EC2 instances with AWS Nitro System hardware isolation, which AWS says keeps a zero-day vulnerability in Envoy contained to a single load balancer. TLS certificates come from AWS Certificate Manager, AWS WAF web ACLs can inspect proxy traffic, configuration can be encrypted with a customer-managed KMS key, and metrics and Envoy logs flow to Amazon CloudWatch.

![](https://docs.aws.amazon.com/images/elasticloadbalancing/latest/elbproxy/images/architecture.png)

*ELB for Envoy control plane and data plane (source:*[*AWS documentation*](https://docs.aws.amazon.com/elasticloadbalancing/latest/elbproxy/how-proxies-work.html)*)*

Several Envoy capabilities do not carry over to the managed version. The [configuration limits page](https://docs.aws.amazon.com/elasticloadbalancing/latest/elbproxy/envoy-limits.html) states that the service does not expose Envoy's admin interface, manages the Envoy command line itself, and rejects dynamic modules as well as the file, stdout, and stderr access loggers, pointing users to the OpenTelemetry, gRPC, and Fluentd loggers instead. Wasm filters run only on the V8 runtime, and Lua scripts lose the io, debug, package, ffi, and jit libraries and cannot use precompiled bytecode. Connection draining is fixed at 60 seconds, and the documentation warns that an update issued while a previous one is still draining terminates the oldest Envoy process immediately, which can forcibly close its remaining connections.

Kubernetes users get a separate migration path. AWS published an [Envoy Gateway remote infrastructure provider](https://github.com/aws/elb-envoy-remote-infra-provider) that moves the proxies to ELB for Envoy while existing Gateway API resources stay unchanged. The launch arrives two months after [AWS App Mesh reached end of support](https://docs.aws.amazon.com/app-mesh/latest/userguide/appmesh-integrations.html) on September 30, 2026, ending the company's earlier managed service built around Envoy sidecars, whose users AWS pointed to Amazon ECS Service Connect. Google Cloud already [runs its Application Load Balancers on Envoy](https://docs.cloud.google.com/load-balancing/docs/https) and lets customers add Wasm plugins and ext_proc callouts through [Service Extensions](https://docs.cloud.google.com/service-extensions/docs/overview). Takeshi Yoneda, who works on service networking infrastructure at Netflix and maintains Envoy, drew the same comparison [on X](https://x.com/mathetake/status/2127482628169490437):

> so AWS joined Google then

Sandip Das, an AWS Container Hero, published a [setup guide](https://www.linkedin.com/pulse/elastic-load-balancing-envoy-aws-setup-routing-rules-when-sandip-das-hntpf/) for running the service behind Envoy Gateway on EKS, where the provider's API is still at `v1alpha1`. He noted that Terraform has no native resource for the proxy yet, that the managed proxy forwards traffic directly to pod IPs and therefore needs routable addresses such as those from the Amazon VPC CNI, and that Envoy Gateway's default access log to stdout is rejected. He also advised against switching an existing Envoy Gateway installation to remote mode, recommending a second installation alongside it with Route 53 weighted records shifting traffic. On when to stay self-managed, he wrote:

> Stay self-managed if you rely on global rate limiting: the rate limit service isn't deployed in remote mode, and local limits count per proxy instance while AWS controls the instance count.

On the [pricing page](https://aws.amazon.com/elasticloadbalancing/pricing/), ELB for Envoy follows the familiar ELB model, with examples showing $0.0275 per hour plus $0.01 per LCU-hour in US East (Ohio). Its LCUs are measured across processed bytes, flows, compute, and memory, with one LCU covering 0.05 vCPU and 0.1 GiB, so the CPU and memory consumed by Lua or Wasm filters count toward the bill. AWS estimates an idle load balancer at $19.80 per month, with EC2 targets and data transfer billed separately.

Hands-on reports have started to appear in the community. Engineers at Classmethod published a [walkthrough](https://dev.classmethod.jp/articles/elb-for-envoy-transit-gateway-1to1-nat/) that used ELB for Envoy as an HTTPS reverse proxy to an internal Application Load Balancer in a separate VPC connected through AWS Transit Gateway. João Rodrigues, a former AWS employee who founded Empirikon Systems and earlier worked at F5 Networks, compared the Wasm, Lua, and ext_proc extension points to F5 iRules and described the trade-off the service removes in a [LinkedIn post](https://www.linkedin.com/posts/rodriguesjoao_aws-envoy-elasticloadbalancing-share-7531650780211159041-gVmn/):

> Envoy brought that power to the cloud-native world, but it came with a cost. If you ran it yourself, you also owned the EKS / ECS cluster, upgrades, the CVE patching and the capacity planning across every AZ.

In the comments, Bernardo Meireles Correa, an AI cloud engineer at Avatier, said the pain of running Envoy on EKS was never the configuration but the upgrade window, and questioned who now controls the Envoy version:

> It also puts your rollout on their calendar. If a filter you depend on breaks on a managed version bump, you cannot pin and ship on your own schedule any more, and the custom auth you run at the edge is exactly the kind of extension that breaks quietly.

The limits page states that customers can select only an Envoy version from the currently supported set, and that a configuration referencing an unavailable extension fails at the `envoy --mode validate` stage rather than at the API. The documentation does not say how long each Envoy release remains supported. Rodrigues replied that many clients brought in F5 or NetScaler appliances because native load balancers lacked the features they needed.

ELB for Envoy is available in US East (N. Virginia, Ohio), US West (Oregon), Europe (Ireland, Frankfurt, Stockholm, Spain), and Asia Pacific (Sydney, Hong Kong, Tokyo, Singapore, Mumbai, Malaysia, Thailand). Further details are available on the [product page](https://aws.amazon.com/elasticloadbalancing/elbproxy) and in the [documentation](https://docs.aws.amazon.com/elasticloadbalancing/latest/elbproxy/what-is.html).

## About the Author

#### **Steef-Jan Wiggers**
