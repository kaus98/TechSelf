---
title: "A Journey to Empowerment: How Zendesk Engineers Transformed Infrastructure Provisioning"
source: "Zendesk Engineering"
source_id: "zendesk-engineering"
category: "company"
url: "https://zendesk.engineering/a-journey-to-empowerment-how-zendesk-engineers-transformed-infrastructure-provisioning-377769097cf7?source=rss----a88376ea904a---4"
author: "Vishnupriya Varadarajan"
published: "2025-06-19"
fetched_at: "2026-12-15T06:10:30+00:00"
tags: []
---

# A Journey to Empowerment: How Zendesk Engineers Transformed Infrastructure Provisioning

_Original: https://zendesk.engineering/a-journey-to-empowerment-how-zendesk-engineers-transformed-infrastructure-provisioning-377769097cf7?source=rss----a88376ea904a---4_

[Storage](https://medium.com/tag/storage?source=post_page---header_tags--377769097cf7------------------------------------------)

[Self Service](https://medium.com/tag/self-service?source=post_page---header_tags--377769097cf7------------------------------------------)

[Infrastructure](https://medium.com/tag/infrastructure?source=post_page---header_tags--377769097cf7------------------------------------------)

[Operators](https://medium.com/tag/operators?source=post_page---header_tags--377769097cf7------------------------------------------)

[Vishnupriya Varadarajan](https://medium.com/@priya.srikanth88?source=post_page---byline--377769097cf7------------------------------------------)

7 min read

·

Jun 17, 2025

--

Press enter or click to view image in full size

In the fast-paced world of engineering, the dream of easy infrastructure management and provisioning is a common aspiration. At Zendesk, this sentiment resonates deeply among our engineers. When we talk about infrastructure, we refer to a wide range of tools such as MySQL, S3, DynamoDB, Kafka topics, compute resources, network and routing configurations, security groups, secrets, credentials, configuration settings, dashboards, monitors, and log management.

## Challenges with self-service provisioning

In our recent blog post, [Unlocking Efficiency: A New Era for Datastore Provisioning](https://zendesk.engineering/unlocking-efficiency-a-new-era-for-datastore-provisioning-ee309240a2a4), we introduced the concept of self-service infrastructure and explored the challenges engineers faced before this transformation. As we delved into our self-service journey, we recognized that there was no unified method for teams to provision their various self-service infrastructure components. This lack of a standardized process led to a multitude of inconsistencies, making maintenance and upgrades a significant headache.

We hadn’t quite reached our vision of engineers being able to provision their infrastructure with just a click of a button. In this blog post, we will introduce the missing component that connects the service.yml file and the self-service operators, which ultimately makes self-service infrastructure a reality.

## Continuing the Genie analogy

In [Simplifying Datastore Provisioning with Kubernetes Operators](https://zendesk.engineering/simplifying-datastore-provisioning-with-kubernetes-operators-a403d9ecd99c), we discussed the challenges of manual datastore provisioning and how our storage solutions have evolved to meet these challenges. In that article, we suggested a Datastore Genie was required to provision datastores for engineering teams. To borrow that same analogy, we now envisioned a dedicated ‘genie’ for managing each type of infrastructure. Whether it’s provisioning datastores, managing Kafka topics, or handling compute resources, each genie is specialized in its domain, ready to fulfill the wishes of our engineering teams.

But the genie needs assistance; when granting wishes, the genie needs something that:

- confirms the wish is valid
- routes the wish to the right genie to grant it
- monitors the wish to ensure it has been successfully granted.

So let us introduce our genie’s special helpers.

## Gatekeeper: Ensuring valid wishes

Before we can call upon our genie to provision our infrastructure, we need to ensure that the wishes being made are legitimate and that the teams making them are authorized. We need a vigilant guardian — a gatekeeper — that validates the requests for infrastructure provisioning coming in from eligible engineering teams.

The gatekeeper’s role? To check for necessary permissions and ensure that the services requesting infrastructure adhere to a unified convention. Without this gatekeeper, we would run the risk of unauthorized or erroneous requests, affecting the integrity of our provisioning workflow.

## Orchestrator: Directing the wishes

Once a wish has been validated, the request needs to be routed to the appropriate genie. Please meet our Orchestrator. It’s responsible for directing provisioning requests to the right Kubernetes operator.

By effectively managing these requests, the Orchestrator ensures that each genie can focus on what they do best: streamlining the provisioning process and enhancing overall efficiency.

## Watchdog: Monitoring the wish to completion

While all of the above is occurring, the genie’s wishes are monitored by the attentive Watchdog — they play a crucial role in streamlining the deployment process by monitoring the status of various CustomResources(CRs).

## Wish Alchemist: Transforming wishes into actionable requests

But how do we bring together the capabilities of the Gatekeeper, the Orchestrator and the Watchdog to provide such a seamless service? And how do we ensure our engineers don’t need to think about any of the above?

The next genie helper to come to the party is the Wish Alchemist. It blends the requests together for the genies to act upon. Ultimately, we envision a single product that seamlessly integrates the functions of orchestration, validation of legitimate wishes, and the transformation of those wishes into actionable requests. This unified solution, embodied by the Wish Alchemist, streamlines our infrastructure provisioning process, making it more efficient and user-friendly.

## Foundation Interface: Zendesk’s Wish Alchemist

Press enter or click to view image in full size

The Foundation Interface serves as the entry point for all infrastructure provisioning at Zendesk. Engineering teams submit a YAML file that outlines the specifications for provisioning each infrastructure component. This YAML file is processed through our deployment pipeline via Spinnaker. During each deployment, Spinnaker triggers a webhook to the Foundation Interface. Foundation Interface validates the YAML, orchestrates the infrastructure provisioning, and sends the provisioning status back to Spinnaker. Spinnaker then advances the deployment process to the next stage upon the successful provisioning of the requested infrastructure.

Here’s a sample YAML configuration that specifies the requirements for provisioning:

- an Aurora datastore
- an S3 bucket
- a Redis database.

```
version: "1.0"name: "Ticket Service"description: "A service for creating and storing customer tickets"product: "ZenTicket"team: "Zen Tickets team"infrastructure:aurora:  - name: "TicketInventory"    attributes:      instanceType: "db.t4g.medium"S3:  - name: "TicketInventory"   attributes:         lifecycle_policies:          expire_objects_after_days: 30Redis:  - name: "TicketInventory"    attributes:        size: micro        purpose: cache
```

## Responsibilities of the Foundation Interface API

### YAML validation — aka our Gatekeeper

All Kubernetes operators working in the background to provision the requested infrastructure expect the YAML to follow a specific format to ensure:

- all components are named, tagged, and tracked uniformly so the infrastructure at Zendesk is consistent and predictable
- ease of maintenance and future upgrades.

One of the critical responsibilities of the Foundation Interface API is to validate the YAML configuration submitted by engineering teams to ensure it meets the specification, and provide early feedback.

Below is an example of YAML to provision an Aurora datastore.

```
version: "1.0"name: "Ticket Service"description: "A service for creating and storing customer tickets"product: "ZenTicket"team: "Zen Tickets team"infrastructure:aurora:  - gnome: "Ticket Service"    attributes:      instanceType: "db.t4g.medium"
```

In this case, the Foundation Interface API would return the below error as the field it is expecting, “name”, is misspelled as “gnome”.

```
Error: Missing name field
```

The Foundation Interface effectively identifies the absence of the mandatory “name” field in the YAML configuration, ensuring compliance with specifications.

By delivering this early feedback, engineering teams can address the issue proactively and reduce risks and delays later down the deployment pipeline.

## Our Orchestrator

Once the validation is successful, the Foundation Interface routes these requests to the appropriate Kubernetes operators for provisioning the infrastructure. Infrastructure operators extend the Kubernetes API through CustomResourceDefinitions (CRDs). Each operator includes controllers that monitor instances of these CRDs, ensuring that the current state of each datastore aligns with the desired state.

The Foundation Interface is responsible for:

- converting the YAML files submitted by engineering teams into Custom Resources (CRs)
- routing the CRs to the corresponding operator.

Press enter or click to view image in full size

The image above illustrates the workflow where:

1. User submits the service.yaml which contains the definition for our:– Storage– Vault Access– Service Access– Secret Access
2. Foundation Interface validates the YAML file.
3. The validated YAML is separated into CRs for each defined infrastructure component:– Storage Request CR– Vault Access CR– Service Access CR– Secret Access CR
4. Each downstream operator processes the CRs and provision the infrastructure.

## Our Watchdog

As an additional benefit, the Foundation Interface plays a crucial role in streamlining the deployment process by monitoring the status of various CustomResources(CRs).

Its primary functions include:

1. Continuously assessing the status of different CRs to determine if the underlying infrastructure is ready for application deployment.
2. Downstream operators updating the status of the CR to indicate whether the provisioning has succeeded or failed. Foundation Interface communicates the results back to Spinnaker. If the status indicates success, Spinnaker proceeds with the actual application deployment.

This monitoring capability eliminates the need for engineering teams to follow up on infrastructure deployment.

## End-to-end infrastructure provisioning

The image below illustrates the complete workflow.

Press enter or click to view image in full size

1. Deployment initiation: The deployment process begins when a user triggers a deployment via Spinnaker.
2. Webhook trigger: Spinnaker sends a webhook request to the Foundation Interface, signaling the start of the deployment process.
3. YAML validation: Upon receiving the webhook, the Foundation Interface validates the provided YAML configuration to ensure it adheres to the required specifications.
4. CR parsing and orchestration: After successful validation, the Foundation Interface parses the YAML file into Custom Resources (CRs) for each defined infrastructure component. This structured representation allows for efficient processing and provisioning.
5. Provisioning by downstream operators: Each downstream operator receives the relevant CRs and proceeds to provision the necessary infrastructure components as specified.
6. Status monitoring: The Foundation Interface continuously monitors the status of the CRs to assess whether the infrastructure is fully provisioned and ready for deployment.
7. Status communication: Once the infrastructure status is determined, the Foundation Interface communicates the results back to Spinnaker. If the status indicates that provisioning has succeeded, Spinnaker can then proceed with the actual application deployment.

## Conclusion: A new era for Zendesk engineers

By implementing the Foundation Interface service, we not only standardized and streamlined the infrastructure provisioning process but also empowered our engineers to take control of their services. This transformation has led to more consistent, predictable, and efficient infrastructure at Zendesk, enabling teams to focus on what they do best: building innovative solutions for customers — all due to the simple act of allowing infrastructure to be built with a few lines of YAML and a click of a button!

As we continue to evolve and expand this platform, we remain committed to understanding and addressing the needs of our engineering teams. The journey towards efficient infrastructure provisioning is just beginning, and we are excited to see where it takes us.

Stay tuned for our next article — “Unleashing the Magic of Zendesk Datastore Management: Your One-Stop Self-Service Hub!”
