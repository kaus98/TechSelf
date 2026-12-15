---
title: "Light Switch to Dimmer: NVIDIA’s Vladimir Troy and Warren Barkley on Data Centers That Work With the Grid"
source: "NVIDIA Blog"
source_id: "nvidia-blog"
category: "company"
url: "https://blogs.nvidia.com/blog/grid-data-centers/"
author: "Brian Caulfield"
published: "2026-12-03"
fetched_at: "2026-12-15T06:08:39+00:00"
tags: []
---

# Light Switch to Dimmer: NVIDIA’s Vladimir Troy and Warren Barkley on Data Centers That Work With the Grid

_Original: https://blogs.nvidia.com/blog/grid-data-centers/_

The grid is built for rush hour.

Traditional data centers work like a light switch, said Warren Barkley, vice president of super intelligence (SI) factories at NVIDIA: on or off. The next generation can work more like a dimmer, easing demand when the grid is under strain and increasing computing activity when more power is available.

Barkley and Vladimir Troy, vice president of SI infrastructure at NVIDIA, laid out how [NVIDIA DSX](https://www.nvidia.com/en-us/data-center/products/dsx/) makes that possible Thursday at GTC Washington, D.C., in a spotlight session titled “Powering SI Factories: Unlocking Grid Capacity, Innovation and Energy Independence.”

They organized the [talk](http://nvidia.com/en-us/on-demand/session/gtcdc26-dc61104) around three resources every community cares about: the grid, the power that reaches the data center and the water used to cool it.

The goal, Troy said, is for every data center to be “a terrific grid citizen, not just a passive resource.”

With that kind of flexibility, Barkley said, about 100 gigawatts of capacity could open up on the U.S. grid if data centers curtailed power just 0.5% of the time, or about 44 hours a year. Troy put that in perspective: about 50 Hoover Dams, or 100 nuclear power plants.

“That’s a lot of transmission. That’s a lot of investment,” Troy said. “And that’s already right there.”

Flexibility doesn’t have to cost productivity, Barkley said. On a summer evening in Phoenix, Arizona, when air conditioning strains the grid, a data center can slow some inference work and shift training to the middle of the night. Onsite batteries and generation can help bridge the gap, too.

## **Earning More Power**

Flexibility can also unlock more power. After NVIDIA’s Eos data center in Santa Clara, California, showed it could reduce demand on request, Silicon Valley Power offered to raise its capacity by 25%, from about 9 megawatts to 11 megawatts, through its [FLIP program](https://www.siliconvalleypower.com/Home/Components/News/News/45589/6271).

“We had 1,000 GPUs in this data center that were just sitting idle because we didn’t have the power for them,” Barkley said. More power would put them to work.

The NVIDIA DSX AI Factory Platform connects energy management systems with workload controls so operators can respond to grid signals by temporarily slowing or pausing workloads that can wait.

GE Vernova and Hitachi Energy are among the energy companies working with NVIDIA on these controls, Barkley said, and GE Vernova completed a simulated test showing its energy systems and NVIDIA DSX can exchange signals to adjust power use to grid conditions.

Infrastructure developers Nebius, Nscale and Verrus are working with NVIDIA DSX to coordinate computing demand with available power. Energy providers and grid operators including Constellation Energy, ENGIE, Silicon Valley Power and TotalEnergies are collaborating with NVIDIA on grid flexibility.

Energy infrastructure and software partners including Baker Hughes, Bay Compute, Camus Energy, Eaton, Emerald AI, GE Vernova, Hitachi Energy, Johnson Controls, Phaidra, SLB, Verse and Voltalis are helping connect energy infrastructure with data center design and operations.

NVIDIA also works with EPRI, the utility industry’s research arm, and engages with grid operators such as ERCOT and regulators including FERC, Troy said. “This is critical infrastructure that impacts all of us,” he said. “Every voice needs to be heard.”

## **Every Watt, Every Drop**

“Every watt that is delivered should be used in the most responsible way,” Troy said. For example, at a 100-megawatt site, Barkley said, only about 60 megawatts is left for computing after facility overhead, rack losses and operational inefficiency.

NVIDIA DSX MaxLPS shifts power between racks as workloads rise and fall, smoothing spikes to get more tokens from the same power. Barkley compared it to stop-and-go traffic, where what matters isn’t how fast the next four feet are covered but keeping a steady flow.

Cooling is the biggest energy user after computing, Troy said, and conventional systems only react after loads change. Partners like Phaidra apply agents through NVIDIA DSX Exchange so cooling and computing systems share information and respond before temperatures swing.

Cooling has long forced a trade-off between water and power, Troy said: evaporate more water, or run power-hungry chillers. NVIDIA’s answer works like a car radiator, a closed loop made possible by designing systems that run on 45°C (113°F) coolant.

“You now can go to dry coolers just like in the car. You no longer need to evaporate. You just use the ambient air,” Troy said. Switch is already deploying data centers that no longer use evaporative cooling, he added.

Even in hot places like Phoenix, trim coolers are needed only a fraction of the year. “No water, less power,” Troy said.

Building responsibly starts with power, Troy said in closing, making sure new data centers are built “as an asset, not only to the grid, but to the communities.”
