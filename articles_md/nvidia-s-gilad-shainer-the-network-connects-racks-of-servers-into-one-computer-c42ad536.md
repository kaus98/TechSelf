---
title: "NVIDIA’s Gilad Shainer: The Network Connects Racks of Servers Into ‘One Computer’"
source: "NVIDIA Blog"
source_id: "nvidia-blog"
category: "company"
url: "https://blogs.nvidia.com/blog/gtc-washington-dc-gilad-shainer/"
author: "NVIDIA Writers"
published: "2026-12-03"
fetched_at: "2026-12-15T06:07:53+00:00"
tags: []
---

# NVIDIA’s Gilad Shainer: The Network Connects Racks of Servers Into ‘One Computer’

_Original: https://blogs.nvidia.com/blog/gtc-washington-dc-gilad-shainer/_

When Gilad Shainer, senior vice president of networking at NVIDIA, looks at all the components of a super intelligence (SI) factory — from servers, CPUs, GPUs and LPUs to DPUs, NICs and switches — he sees one thing.

“I see a single unit of computing,” he said Thursday in a spotlight session at GTC Washington, D.C. “This is one computer.”

The network is the connective tissue that turns those components from a server farm — a collection of servers — into a supercomputer, Shainer said. And NVIDIA has developed five networks to make it happen.

[Read All NVIDIA GTC Washington, D.C., News](https://blogs.nvidia.com/gtc-washington-dc-2026-news/)

The networks each have a specific role but are designed together, Shainer continued.

- Scale-up links GPUs into a single unit using NVIDIA NVLink interconnect technology and currently connects 72 GPUs, with plans to grow to more than 1,000.
- Scale-out connects many of those units into a cluster of hundreds of thousands of GPUs using NVIDIA Spectrum-X Ethernet and InfiniBand networking.
- Scale-across, with NVIDIA Spectrum-XGS, links distant data centers so they can run a single workload.
- Context scale offers a new storage tier for inference data, built on NVIDIA BlueField DPUs.
- Scale-in replaces the traditional front-end network and secure traffic among agents, models and storage.

![](https://blogs.nvidia.com/wp-content/uploads/2026/12/GTC_DC_Gilad_Shainer_2_1-960x540.jpg)

NVIDIA may not be done adding networks. “We’ll figure out if the sixth is going to come somewhere in the future,” he said.

In the meantime, NVIDIA is advancing network topology, Shainer said, with a multi-plane approach that improves scale while reducing the number of switches. The company also plans to demonstrate a new optical module at the Optical Fiber Communication conference in March.

Optics are a big power draw as these networks grow, Shainer explained. Optical networks use nearly 10% of compute power today, but NVIDIA has an approach to reduce it: co-packaged optics, which put the optical engine in the same package as the switch chip.

Shainer turned to Fiachra Groarke, Lambda’s vice president of cloud and AI networking, to discuss what introducing co-packaged optics looks like at an SI factory.

Shainer had seen Lambda’s factory himself. “In my life, I visited many data centers,” he said. “This data center I visited, I think, was the most beautiful of them all.”

![](https://blogs.nvidia.com/wp-content/uploads/2026/12/GTC_DC_Gilad_Shainer_5-960x540.jpg)

What made Lambda’s data center stand out to Shainer was that it’s one of the first large-scale factories running co-packaged optics. With more than 10,000 NVIDIA Blackwell Ultra GPUs split between pluggable and co-packaged optics, the two could be compared side by side.   
   
 The comparison produced “really nice results,” Groarke said. Latency fell 10% as the test scaled to a full 16-rack pod, and the optics ran 15 degrees Celsius cooler than pluggable modules, while throughput and error rates held steady.

Shainer noted the efficiencies pay off in revenue: Each switch converted to co-packaged optics is worth about $100,000 over three years because the saved power can run more GPUs.

But, the improvements don’t only bring in more revenue, Groarke added. They also mean “real reliability gains” for customers, with fewer interruptions and quicker repairs.

Consequently, Groarke said, the plan for the future is to “double down” on the technology.

“It really just helps us scale around two constraints that come up every time: power and reliability,” he said. “Anything we can do to make those better for customers — even if it’s one or 10% — is worthwhile.”

[Read All NVIDIA GTC Washington, D.C., News](https://blogs.nvidia.com/gtc-washington-dc-2026-news/)
