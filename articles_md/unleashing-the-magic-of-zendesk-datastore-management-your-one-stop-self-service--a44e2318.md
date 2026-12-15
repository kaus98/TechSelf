---
title: "Unleashing the Magic of Zendesk Datastore Management: Your One-Stop Self-Service Hub!"
source: "Zendesk Engineering"
source_id: "zendesk-engineering"
category: "company"
url: "https://zendesk.engineering/unleashing-the-magic-of-zendesk-datastore-management-your-one-stop-self-service-hub-90bdb8813a13?source=rss----a88376ea904a---4"
author: "Jill Stephen"
published: "2025-06-30"
fetched_at: "2026-12-15T06:09:47+00:00"
tags: []
---

# Unleashing the Magic of Zendesk Datastore Management: Your One-Stop Self-Service Hub!

_Original: https://zendesk.engineering/unleashing-the-magic-of-zendesk-datastore-management-your-one-stop-self-service-hub-90bdb8813a13?source=rss----a88376ea904a---4_

[Self Service](https://medium.com/tag/self-service?source=post_page---header_tags--90bdb8813a13------------------------------------------)

[Storage](https://medium.com/tag/storage?source=post_page---header_tags--90bdb8813a13------------------------------------------)

[DevOps](https://medium.com/tag/devops?source=post_page---header_tags--90bdb8813a13------------------------------------------)

[Data Storage](https://medium.com/tag/data-storage?source=post_page---header_tags--90bdb8813a13------------------------------------------)

[Jill Stephen](https://medium.com/@jill.stephen?source=post_page---byline--90bdb8813a13------------------------------------------)

6 min read

·

Jun 30, 2025

--

Press enter or click to view image in full size

You may be new to this series; and if so welcome! If so, I encourage you to start at the beginning of our datastore journey and see the blog post “[**Unlocking Efficiency: A New Era for Datastore Provisioning**](https://zendesk.engineering/unlocking-efficiency-a-new-era-for-datastore-provisioning-ee309240a2a4)**”.**

Already up to date in our series? MAGICAL — then let’s continue with a quick re-cap.

**Where are we?**

We have introduced you to a multitude of aspects all pertaining to how we make the provisioning and utilisation of datastores quick, no-fuss and simple — as simple as clicking your fingers or making a wish.

By continuing our theme of MAGIC, we enabled engineers at Zendesk to:

- Make a wish (detail what datastore they want and how they want it through a few lines of .yaml)
- Ensuring the wish is realistic (as unfortunately we are in fact engineers, not genies)
- Have the genie grant that wish (via kubernetes operator)
- Enable our wishes to be shared (via connecting our applications to our datastores)

Your wish (datastore) has been granted — but why stop the fun there? Wouldn’t you like to check-up on that magic whenever you so desire and do additional cool stuff? Of course you would.

Press enter or click to view image in full size

Introducing — Zendesk Datastore Magic (otherwise known as Zendesk Datastore Management — or ZDM).

**Making the magic visible**

Inside the magic lamp there has been a whole lotta magic happening — so as engineers we thought: wouldn’t our fellow engineers like to consume and see this magic anytime they want? We worked with our datastore owners to understand the basic needs for this visualisation:

- End-users want to see details on the self-service datastore they have provisioned and own, regardless of type (e.g. Aurora, Dynamo, S3, doesn’t matter — all are visible in one spot)
- They want to be able to track key elements such as utilisation and monitoring behaviour
- They want to be able to “do-stuff” for their datastore with ease

To summarise the above into actions, we wanted to simplify the ability to perform datastore tasks from within Zendesk Datastore Management. So in an ideal world, our end-users wishes would be:

- To confirm that their datastore has been provisioned correctly
- To show datastore health
- Check up on backups
- Integrate with Remote Incident Console (RIC)
- Be able to trigger a manual backup
- Be able to restore a backup
- Link to monitoring capabilities such as Datadog logs
- View estimates on how much that datastore is costing

**Your wish is our command!**

We knew we needed to reflect the beauty and magic of the wishes granted by the Genie while being easy to consume for us mere mortals just wanting to understand our wishes. In theory, we determined this as two “viewpoints” to satisfy the above requirements:

- A list of all self-service datastores
- Individual datastore and actions

To make this magic come to life, we developed a web application with a React frontend and a Golang backend. The backend interacts with the Kubernetes API and informers to query multiple Kubernetes clusters and maintain an in-memory state of the world. Why? Well, this allows us to completely reskin the app or make quality of life changes without changing the structure of the backend api.

**Introducing — real life Zendesk Datastore Management!**

Welcome to our one-stop hub for all things self-service datastores! We brought our vision to life so users can navigate to the homepage and view all self-service datastores and key information straight off the bat:

Press enter or click to view image in full size

From this one spot, engineers can:

- View all self-service datastores
- Filter by items such as team, type of datastore or service it pertains to
- Estimated monthly costs
- The pods the datastore has been deployed to and their health
- Better graphical representation of config, including reader node count

You will notice there is another cool element included here — metadata! We capture important elements defined in a datastores service.yml that captures the essence of the importance of the datastore, such as:

- Is it customer data in this datastore?
- Is it the primary source of data?
- What kinds of things does it impact if unavailable (e.g. internal reporting, machine learning etc.)

This critical information helps us define the Tier of a datastore — making it clear to us how much trouble we are in if the datastore becomes unavailable, enabling efficient incident management triaging.

**Digging deeper into datastore specifics**

Users can then burrow further into the realm of their datastore by selecting the specific datastore, bringing them to our second viewpoint:

Press enter or click to view image in full size

Press enter or click to view image in full size

End users can now see their wishes come to life — and in real time! Through successfully embedding key datadog information of the datastore to the specific datastore viewpoint, anyone can quickly assess overall health, utilisation and any potential spikes of anomalies of the datastore requiring more drill down into, enabling engineers to problem solve issues quickly and efficiently.

But wait… we didn’t just want to SEE magic right? We also wanted to be able to perform our own spells on our datastores where possible.

**Engineers can perform their own magic with the click of a button!**

Enabling datastore owners to be able to perform tasks from within the one-stop hub was one of our key requirements. This included the ability to trigger things such as backups, restorations and recovery steps.

Press enter or click to view image in full size

We integrated ZDM directly to AWS, ZDM can talk DIRECTLY to AWS therefore enabling Engineers to use datastore functionality via ZDM. Therefore engineers can now execute practical functionality to support maintaining their datastores with the click of a button! That sounds pretty magical to me. The benefits?

- Majorly reducing the time to bring up a healthy cluster especially during an incident or disaster and
- IAM security by default; engineers do not need AWS console access to perform critical maintenance tasks — this is managed at the application level via IAM role in ZDM!

This works by ZDM essentially telling AWS to perform a certain task, e.g. make a backup, and display results within ZDM; additionally, it ensures that self-service is aware the backup has been created, which in turn will make sure that the new “backup” cluster is also visible in ZDM (and usable in other parts of self service).

**Operation ‘keep our engineers happy’ — complete!**

ZDM has proven indispensable to our engineers by providing a simple UI to navigate all their self-service datastores and perform necessary actions as and when they need it. By putting the power in the hands of the datastore owners via the self-service way, Zendeskians can feel in control of the datastores they create and manage!

And what else do we want to be in control of for our datastore — COST; next up in our series, we have ‘Optimising Cloud Cost Savings with Tiering and Sharing’. Stay tuned!
