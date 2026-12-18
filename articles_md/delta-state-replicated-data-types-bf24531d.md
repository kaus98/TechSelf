---
title: "Delta State Replicated Data Types"
source: "Distributed Systems & Data Papers"
source_id: "distributed-systems-papers"
category: "paper"
url: "https://arxiv.org/pdf/1603.01529"
author: ""
published: "2016"
fetched_at: "2026-12-15T10:38:45+00:00"
tags: []
---

# Delta State Replicated Data Types

_Original: https://arxiv.org/pdf/1603.01529_

Paulo S´ergio Almeida, Ali Shoker, and Carlos Baquero

HASLab/INESC TEC and Universidade do Minho, Portugal

![Equation 1](assets/delta-state-replicated-data-types-bf24531d/eq-01.png)

![Equation 2](assets/delta-state-replicated-data-types-bf24531d/eq-02.png)

![Equation 3](assets/delta-state-replicated-data-types-bf24531d/eq-03.png)

![Equation 4](assets/delta-state-replicated-data-types-bf24531d/eq-04.png)

![Equation 5](assets/delta-state-replicated-data-types-bf24531d/eq-05.png)

Eventual consistency (EC) is a relaxed consistency model that is often adopted typical approach in EC systems is to allow replicas of a distributed object to prone, Conﬂict-Free Replicated Data Types (CRDTs) \[4,5\] were introduced, alaims to represent the operation, which is then shipped to all replicas. Once received, the representation of the operation is applied remotely using eﬀect.

![Equation 6](assets/delta-state-replicated-data-types-bf24531d/eq-06.png)

![Equation 7](assets/delta-state-replicated-data-types-bf24531d/eq-07.png)

![Equation 8](assets/delta-state-replicated-data-types-bf24531d/eq-08.png)

![Equation 9](assets/delta-state-replicated-data-types-bf24531d/eq-09.png)

![Equation 10](assets/delta-state-replicated-data-types-bf24531d/eq-10.png)

![Equation 11](assets/delta-state-replicated-data-types-bf24531d/eq-11.png)

![Equation 12](assets/delta-state-replicated-data-types-bf24531d/eq-12.png)

other replicas through shipping its entire state. A received state is incorporated over a join-semilattice \[10,5\]. Op-based CRDTs have some advantages as they can allow for simpler implementations, concise replica state, and smaller messages; however, they are to maintain since large logs must be retained to prevent duplication even if TCP since all nodes must be coordinated by the middleware. Third, the op-based ap- The alternative is to use state-based systems, which are free from these limthe state size depends on the set size, that grows as more operations are inare not). Recently, there has been a demand for CRDTs with large state sizes In this paper, we rethink the way state-based CRDTs should be designed, CRDTs that demand exactly-once delivery and are prone to message dupliobject. The changes to the local state are then incorporated at other replicas by joining the shipped deltas with their own states. The use of “deltas” (i.e., incremental states) may look intuitive in state dissemination; however, this is not the case for state-based CRDTs. The reason is that once a node receives an entire state, merging it locally is simple since there

![Equation 13](assets/delta-state-replicated-data-types-bf24531d/eq-13.png)

![Equation 14](assets/delta-state-replicated-data-types-bf24531d/eq-14.png)

![Equation 15](assets/delta-state-replicated-data-types-bf24531d/eq-15.png)

![Equation 16](assets/delta-state-replicated-data-types-bf24531d/eq-16.png)

![Equation 17](assets/delta-state-replicated-data-types-bf24531d/eq-17.png)

![Equation 18](assets/delta-state-replicated-data-types-bf24531d/eq-18.png)

![Equation 19](assets/delta-state-replicated-data-types-bf24531d/eq-19.png)

![Equation 20](assets/delta-state-replicated-data-types-bf24531d/eq-20.png)

![Equation 21](assets/delta-state-replicated-data-types-bf24531d/eq-21.png)

![Equation 22](assets/delta-state-replicated-data-types-bf24531d/eq-22.png)

![Equation 23](assets/delta-state-replicated-data-types-bf24531d/eq-23.png)

![Equation 24](assets/delta-state-replicated-data-types-bf24531d/eq-24.png)

![Equation 25](assets/delta-state-replicated-data-types-bf24531d/eq-25.png)

![Equation 26](assets/delta-state-replicated-data-types-bf24531d/eq-26.png)

fragments” and usually must be causally merged to maintain the desired semanproofs and examples. a corresponding simple anti-entropy algorithm. We then show how to ensure shipped and joined. that adapt known CRDT designs and also introduce a generic kernel for the defavoided for new datatypes by writing all mutations as delta-mutations, and only

![Equation 27](assets/delta-state-replicated-data-types-bf24531d/eq-27.png)

![Equation 28](assets/delta-state-replicated-data-types-bf24531d/eq-28.png)

![Equation 29](assets/delta-state-replicated-data-types-bf24531d/eq-29.png)

![Equation 30](assets/delta-state-replicated-data-types-bf24531d/eq-30.png)

![Equation 31](assets/delta-state-replicated-data-types-bf24531d/eq-31.png)

![Equation 32](assets/delta-state-replicated-data-types-bf24531d/eq-32.png)

![Equation 33](assets/delta-state-replicated-data-types-bf24531d/eq-33.png)

![Equation 34](assets/delta-state-replicated-data-types-bf24531d/eq-34.png)

![Equation 35](assets/delta-state-replicated-data-types-bf24531d/eq-35.png)

![Equation 36](assets/delta-state-replicated-data-types-bf24531d/eq-36.png)

The network is asynchronous; there is no global clock, no bound on the time not corrupted). Some messages will, however, eventually get through: if a node

![Equation 37](assets/delta-state-replicated-data-types-bf24531d/eq-37.png)

![Equation 38](assets/delta-state-replicated-data-types-bf24531d/eq-38.png)

![Equation 39](assets/delta-state-replicated-data-types-bf24531d/eq-39.png)

![Equation 40](assets/delta-state-replicated-data-types-bf24531d/eq-40.png)

![Equation 41](assets/delta-state-replicated-data-types-bf24531d/eq-41.png)

![Equation 42](assets/delta-state-replicated-data-types-bf24531d/eq-42.png)

![Equation 43](assets/delta-state-replicated-data-types-bf24531d/eq-43.png)

Conﬂict-Free Replicated Data Types \[4,5\] (CRDTs) are distributed datatypes CRDTs achieve this through propagating updates of the local state by dissem-

![Equation 44](assets/delta-state-replicated-data-types-bf24531d/eq-44.png)

![Equation 45](assets/delta-state-replicated-data-types-bf24531d/eq-45.png)

![Equation 46](assets/delta-state-replicated-data-types-bf24531d/eq-46.png)

X ⊑m(X)

In this way, for each replica there is a monotonic sequence of states, deﬁned under the lattice partial order, where each subsequent state subsumes the previous state formed using the local state without requiring inter-replica communication; how- Given the mathematical properties of join, if mutations stop being issued and anti-entropy proceeds, all replicas eventually converge to the same state. i.e. the

![Equation 47](assets/delta-state-replicated-data-types-bf24531d/eq-47.png)

![Equation 48](assets/delta-state-replicated-data-types-bf24531d/eq-48.png)

![Equation 49](assets/delta-state-replicated-data-types-bf24531d/eq-49.png)

![Fig. 1](assets/delta-state-replicated-data-types-bf24531d/figure-01.png)

*Fig. 1: State-based Counter CRDT; replica i.*

![Equation 50](assets/delta-state-replicated-data-types-bf24531d/eq-50.png)

![Equation 51](assets/delta-state-replicated-data-types-bf24531d/eq-51.png)

![Equation 52](assets/delta-state-replicated-data-types-bf24531d/eq-52.png)

![Equation 53](assets/delta-state-replicated-data-types-bf24531d/eq-53.png)

![Equation 54](assets/delta-state-replicated-data-types-bf24531d/eq-54.png)

![Equation 55](assets/delta-state-replicated-data-types-bf24531d/eq-55.png)

state, and possibly any received modiﬁcations that eﬀectively changed it. This is, join.

![Equation 56](assets/delta-state-replicated-data-types-bf24531d/eq-56.png)

![Equation 57](assets/delta-state-replicated-data-types-bf24531d/eq-57.png)

![Equation 58](assets/delta-state-replicated-data-types-bf24531d/eq-58.png)

![Equation 59](assets/delta-state-replicated-data-types-bf24531d/eq-59.png)

We introduce Delta-State Conﬂict-Free Replicated Data Types, or δ-CRDT for short, as a new kind of state-based CRDTs, in which delta-mutators are deﬁned

![Equation 60](assets/delta-state-replicated-data-types-bf24531d/eq-60.png)

![Equation 61](assets/delta-state-replicated-data-types-bf24531d/eq-61.png)

![Equation 62](assets/delta-state-replicated-data-types-bf24531d/eq-62.png)

![Equation 63](assets/delta-state-replicated-data-types-bf24531d/eq-63.png)

![Equation 64](assets/delta-state-replicated-data-types-bf24531d/eq-64.png)

or joining the current state with some received delta-group D:

![Equation 65](assets/delta-state-replicated-data-types-bf24531d/eq-65.png)

![Equation 66](assets/delta-state-replicated-data-types-bf24531d/eq-66.png)

![Equation 67](assets/delta-state-replicated-data-types-bf24531d/eq-67.png)

![Equation 68](assets/delta-state-replicated-data-types-bf24531d/eq-68.png)

![Equation 69](assets/delta-state-replicated-data-types-bf24531d/eq-69.png)

local states. Received delta-groups can optionally be joined into their buﬀered If the causal order of operations is not important and the intended aim is performance reasons or when doing state transfers to new members.

![Equation 70](assets/delta-state-replicated-data-types-bf24531d/eq-70.png)

![Equation 71](assets/delta-state-replicated-data-types-bf24531d/eq-71.png)

![Equation 72](assets/delta-state-replicated-data-types-bf24531d/eq-72.png)

![Equation 73](assets/delta-state-replicated-data-types-bf24531d/eq-73.png)

![Equation 74](assets/delta-state-replicated-data-types-bf24531d/eq-74.png)

![Equation 75](assets/delta-state-replicated-data-types-bf24531d/eq-75.png)

This equation states that applying a delta-mutator and joining into the cur-

![Equation 76](assets/delta-state-replicated-data-types-bf24531d/eq-76.png)

![Equation 77](assets/delta-state-replicated-data-types-bf24531d/eq-77.png)

![Equation 78](assets/delta-state-replicated-data-types-bf24531d/eq-78.png)

size(mδ(X)) ≪size(m(X))

![Equation 79](assets/delta-state-replicated-data-types-bf24531d/eq-79.png)

![Equation 80](assets/delta-state-replicated-data-types-bf24531d/eq-80.png)

![Equation 81](assets/delta-state-replicated-data-types-bf24531d/eq-81.png)

function comparison), for any alternative delta-mutator. As we will see in the

![Equation 82](assets/delta-state-replicated-data-types-bf24531d/eq-82.png)

![Equation 83](assets/delta-state-replicated-data-types-bf24531d/eq-83.png)

![Equation 84](assets/delta-state-replicated-data-types-bf24531d/eq-84.png)

![Equation 85](assets/delta-state-replicated-data-types-bf24531d/eq-85.png)

![Equation 86](assets/delta-state-replicated-data-types-bf24531d/eq-86.png)

![Equation 87](assets/delta-state-replicated-data-types-bf24531d/eq-87.png)

based CRDTs), which is itself non-idempotent; (2) joining deltas into a deltagroup and disseminating delta-groups at a lower rate than the operation rate

![Equation 88](assets/delta-state-replicated-data-types-bf24531d/eq-88.png)

![Fig. 2](assets/delta-state-replicated-data-types-bf24531d/figure-02.png)

*Fig. 2: A δ-CRDT counter; replica i.*

reduces data communication overhead, since multiple increments from a given source can be collapsed into a single state counter.

![Equation 89](assets/delta-state-replicated-data-types-bf24531d/eq-89.png)

In the δ-CRDT execution model, and regardless of the anti-entropy algorithm delta-mutations generated in the system reach every replica, as expressed by the following proposition.

![Equation 90](assets/delta-state-replicated-data-types-bf24531d/eq-90.png)

![Equation 91](assets/delta-state-replicated-data-types-bf24531d/eq-91.png)

![Equation 92](assets/delta-state-replicated-data-types-bf24531d/eq-92.png)

![Equation 93](assets/delta-state-replicated-data-types-bf24531d/eq-93.png)

once with every other replica, all replica states become equal.

Proof. Trivial, given the associativity, commutativity, and idempotence of the join operation in any join-semilattice.

![Equation 94](assets/delta-state-replicated-data-types-bf24531d/eq-94.png)

![Equation 95](assets/delta-state-replicated-data-types-bf24531d/eq-95.png)

likes on a social network), it may not be critical to have causal consistency, but merely not to lose increments and achieve convergence.

![Equation 96](assets/delta-state-replicated-data-types-bf24531d/eq-96.png)

Algorithm 1: Basic anti-entropy algorithm for δ-CRDT.

![Equation 97](assets/delta-state-replicated-data-types-bf24531d/eq-97.png)

![Equation 98](assets/delta-state-replicated-data-types-bf24531d/eq-98.png)

![Equation 99](assets/delta-state-replicated-data-types-bf24531d/eq-99.png)

cally less periodically), and whether to use the transitive or direct mode are out and network topology.

![Equation 100](assets/delta-state-replicated-data-types-bf24531d/eq-100.png)

![Equation 101](assets/delta-state-replicated-data-types-bf24531d/eq-101.png)

Traditional state-based CRDTs converge using joins of the full state, which implicitly ensures per-object causal consistency \[16\]: each state of some replica of

![Equation 102](assets/delta-state-replicated-data-types-bf24531d/eq-102.png)

![Equation 103](assets/delta-state-replicated-data-types-bf24531d/eq-103.png)

![Equation 104](assets/delta-state-replicated-data-types-bf24531d/eq-104.png)

useful to deﬁne a particular kind of delta-group, which we call a delta-interval:

![Equation 105](assets/delta-state-replicated-data-types-bf24531d/eq-105.png)

The use of delta-intervals in anti-entropy algorithms will be a key ingredient

![Equation 106](assets/delta-state-replicated-data-types-bf24531d/eq-106.png)

![Equation 107](assets/delta-state-replicated-data-types-bf24531d/eq-107.png)

replicas are delta-intervals.

Moreover, to achieve causal consistency the next condition must satisﬁed:

Deﬁnition 6 (Causal delta-merging condition). A delta-interval based anti-

![Equation 108](assets/delta-state-replicated-data-types-bf24531d/eq-108.png)

![Equation 109](assets/delta-state-replicated-data-types-bf24531d/eq-109.png)

This means that a delta-interval is only joined into states that at least reﬂect (i.e., subsume) the state into which the ﬁrst delta in the interval was previously the same outcome of a standard CRDT; this is formally stated in Proposition 2.

![Equation 110](assets/delta-state-replicated-data-types-bf24531d/eq-110.png)

![Equation 111](assets/delta-state-replicated-data-types-bf24531d/eq-111.png)

state-based CRDTs.

![Equation 112](assets/delta-state-replicated-data-types-bf24531d/eq-112.png)

![Equation 113](assets/delta-state-replicated-data-types-bf24531d/eq-113.png)

![Equation 114](assets/delta-state-replicated-data-types-bf24531d/eq-114.png)

![Equation 115](assets/delta-state-replicated-data-types-bf24531d/eq-115.png)

![Equation 116](assets/delta-state-replicated-data-types-bf24531d/eq-116.png)

![Equation 117](assets/delta-state-replicated-data-types-bf24531d/eq-117.png)

![Equation 118](assets/delta-state-replicated-data-types-bf24531d/eq-118.png)

![Equation 119](assets/delta-state-replicated-data-types-bf24531d/eq-119.png)

![Equation 120](assets/delta-state-replicated-data-types-bf24531d/eq-120.png)

Corollary 1. (δ-CRDT causal consistency) Any δ-CRDT in which states are

![Equation 121](assets/delta-state-replicated-data-types-bf24531d/eq-121.png)

Proof. From Proposition 2 and causal consistency of state-based CRDTs.

![Equation 122](assets/delta-state-replicated-data-types-bf24531d/eq-122.png)

Algorithm 2 is a delta-interval based anti-entropy algorithm which enforces the causal delta-merging condition. It can be used whenever the causal consistency

![Equation 123](assets/delta-state-replicated-data-types-bf24531d/eq-123.png)

Algorithm 2: Anti-entropy algorithm ensuring causal consistency of δ-CRDT.

![Equation 124](assets/delta-state-replicated-data-types-bf24531d/eq-124.png)

The algorithm distinguishes neighbor nodes, and only sends to each one appro-

![Equation 125](assets/delta-state-replicated-data-types-bf24531d/eq-125.png)

This handles possible old duplicates and messages arriving out of order. would be the danger of receiving some delayed ack, for a delta-interval sent

![Equation 126](assets/delta-state-replicated-data-types-bf24531d/eq-126.png)

![Equation 127](assets/delta-state-replicated-data-types-bf24531d/eq-127.png)

![Equation 128](assets/delta-state-replicated-data-types-bf24531d/eq-128.png)

![Equation 129](assets/delta-state-replicated-data-types-bf24531d/eq-129.png)

![Equation 130](assets/delta-state-replicated-data-types-bf24531d/eq-130.png)

![Equation 131](assets/delta-state-replicated-data-types-bf24531d/eq-131.png)

![Equation 132](assets/delta-state-replicated-data-types-bf24531d/eq-132.png)

![Equation 133](assets/delta-state-replicated-data-types-bf24531d/eq-133.png)

![Equation 134](assets/delta-state-replicated-data-types-bf24531d/eq-134.png)

number of CRDTs, the goal is not to provide an exhaustive survey, but instead mutators as basic building blocks can only add ﬂexibility to the designs. First, we will cover simple CRDTs and CRDT compositions that do not state, and make use of this identiﬁer in one or more of the mutations. Then, we context. We deﬁne three such dot stores and corresponding lattices, which are including the map itself. All of the selected CRDTs have delta implementations available in C++ \[14\], that complement the speciﬁcations. Most of the Causal CRDTs, including the

![Equation 135](assets/delta-state-replicated-data-types-bf24531d/eq-135.png)

![Equation 136](assets/delta-state-replicated-data-types-bf24531d/eq-136.png)

![Equation 137](assets/delta-state-replicated-data-types-bf24531d/eq-137.png)

![Equation 138](assets/delta-state-replicated-data-types-bf24531d/eq-138.png)

![Equation 139](assets/delta-state-replicated-data-types-bf24531d/eq-139.png)

![Fig. 3](assets/delta-state-replicated-data-types-bf24531d/figure-03.png)

![Fig. 4](assets/delta-state-replicated-data-types-bf24531d/figure-04.png)

*Fig. 4: Lexicographic pair of join-semilattices.*

![Equation 140](assets/delta-state-replicated-data-types-bf24531d/eq-140.png)

![Equation 141](assets/delta-state-replicated-data-types-bf24531d/eq-141.png)

To obtain composite CRDTs, a basic ingredient is being able to obtain states, which are join-semilattices, as composition of join-semilattices. Two common

![Equation 142](assets/delta-state-replicated-data-types-bf24531d/eq-142.png)

Pair In Figure 3 we show the standard pair composition. The bottom is the pair

![Equation 143](assets/delta-state-replicated-data-types-bf24531d/eq-143.png)

Lexicographic Pair A variation of the pair composition is to establish a lexicographic pair. In this construction, in Figure 4, the ﬁrst element takes priority in

![Equation 144](assets/delta-state-replicated-data-types-bf24531d/eq-144.png)

![Equation 145](assets/delta-state-replicated-data-types-bf24531d/eq-145.png)

![Equation 146](assets/delta-state-replicated-data-types-bf24531d/eq-146.png)

The simplest CRDTs are anonymous. This occurs when the mutators do not make use of a globally unique replica identiﬁer, having a uniform speciﬁcation

![Fig. 5](assets/delta-state-replicated-data-types-bf24531d/figure-05.png)

*Fig. 5: δ-CRDT grow-only set, replica i.*

![Equation 147](assets/delta-state-replicated-data-types-bf24531d/eq-147.png)

![Equation 148](assets/delta-state-replicated-data-types-bf24531d/eq-148.png)

![Equation 149](assets/delta-state-replicated-data-types-bf24531d/eq-149.png)

![Equation 150](assets/delta-state-replicated-data-types-bf24531d/eq-150.png)

![Equation 151](assets/delta-state-replicated-data-types-bf24531d/eq-151.png)

*Fig. 6: δ-CRDT two-phase set, replica i.*

for all replicas. (Although for uniformity of notation we will keep parameterizing mutators by replica identiﬁer.)

![Equation 152](assets/delta-state-replicated-data-types-bf24531d/eq-152.png)

2PSet In case one needs to remove elements, there are multiple ways of addressstate being a pair of sets. The name comes from the fact that elements may go \[19\] only does so if the element is already present in the added set.) The join is simply a pairwise join.

![Equation 153](assets/delta-state-replicated-data-types-bf24531d/eq-153.png)

![Equation 154](assets/delta-state-replicated-data-types-bf24531d/eq-154.png)

![Equation 155](assets/delta-state-replicated-data-types-bf24531d/eq-155.png)

![Fig. 7](assets/delta-state-replicated-data-types-bf24531d/figure-06.png)

*Fig. 7: δ-CRDT Add-Wins LWW Set, replica i.*

![Equation 156](assets/delta-state-replicated-data-types-bf24531d/eq-156.png)

![Equation 157](assets/delta-state-replicated-data-types-bf24531d/eq-157.png)

lexicographic pairs, we obtain the behaviour that elements with higher (more Notice that is is up to the client to ensure that supplied timestamps always grow monotonically. Failure to do so is a common source of errors in timestamp

![Equation 158](assets/delta-state-replicated-data-types-bf24531d/eq-158.png)

![Equation 159](assets/delta-state-replicated-data-types-bf24531d/eq-159.png)

![Equation 160](assets/delta-state-replicated-data-types-bf24531d/eq-160.png)

![Equation 161](assets/delta-state-replicated-data-types-bf24531d/eq-161.png)

![Equation 162](assets/delta-state-replicated-data-types-bf24531d/eq-162.png)

that, using a map from globally unique replica identiﬁers to natural numbers,

![Equation 163](assets/delta-state-replicated-data-types-bf24531d/eq-163.png)

![Equation 164](assets/delta-state-replicated-data-types-bf24531d/eq-164.png)

PNCounter By composing, in a pair, two grow-only counters we obtain a second components of the pair, respectively. As expected, the value is obtained by subtracting the decrements from the increments.

![Equation 165](assets/delta-state-replicated-data-types-bf24531d/eq-165.png)

![Equation 166](assets/delta-state-replicated-data-types-bf24531d/eq-166.png)

![Equation 167](assets/delta-state-replicated-data-types-bf24531d/eq-167.png)

![Equation 168](assets/delta-state-replicated-data-types-bf24531d/eq-168.png)

![Fig. 8](assets/delta-state-replicated-data-types-bf24531d/figure-07.png)

*Fig. 8: δ-CRDT positive-negative counter, replica i.*

![Fig. 9](assets/delta-state-replicated-data-types-bf24531d/figure-08.png)

*Fig. 9: δ-CRDT Lexicographic Counter, replica i.*

Lexicographic Counter While the PNCounter was one of the ﬁrst CRDTs Interestingly it proved to be diﬃcult to avoid semantic anomalies in the bemutation. Decrements also increment the ﬁrst component, to ensure that the pair

![Equation 169](assets/delta-state-replicated-data-types-bf24531d/eq-169.png)

![Equation 170](assets/delta-state-replicated-data-types-bf24531d/eq-170.png)

![Equation 171](assets/delta-state-replicated-data-types-bf24531d/eq-171.png)

![Equation 172](assets/delta-state-replicated-data-types-bf24531d/eq-172.png)

![Equation 173](assets/delta-state-replicated-data-types-bf24531d/eq-173.png)

![Equation 174](assets/delta-state-replicated-data-types-bf24531d/eq-174.png)

![Equation 175](assets/delta-state-replicated-data-types-bf24531d/eq-175.png)

tually consistent shopping cart, in Amazon Dynamo \[3\], they had sub-optimal scalability properties \[16\]. Later designs, such as in observed-remove sets without

![Fig. 10](assets/delta-state-replicated-data-types-bf24531d/figure-09.png)

*Fig. 10: Causal Context.*

tombstones \[23\], allow an eﬃcient management of meta-data state and can be context to form the state (a join-semilattice) of a causal CRDT, presenting three

![Equation 176](assets/delta-state-replicated-data-types-bf24531d/eq-176.png)

![Equation 177](assets/delta-state-replicated-data-types-bf24531d/eq-177.png)

Causal Context A common property to causal CRDTs is that events can be assigned unique identiﬁers. A simple mechanism is to create these identiﬁers by replica. The pair is called a dot and the grow-only set of pairs can be called a

![Equation 178](assets/delta-state-replicated-data-types-bf24531d/eq-178.png)

![Equation 179](assets/delta-state-replicated-data-types-bf24531d/eq-179.png)

![Equation 180](assets/delta-state-replicated-data-types-bf24531d/eq-180.png)

Causal Context Compression In practice, a causal context can be eﬃciently compressed without any loss of information. When using an anti-entropy algo-

![Equation 181](assets/delta-state-replicated-data-types-bf24531d/eq-181.png)

1 ≤n ≤maxj(ci) ⇒(j, n) ∈ci.

![Equation 182](assets/delta-state-replicated-data-types-bf24531d/eq-182.png)

for each replica. thus the set remains typically small. Compression is less likely for the causal context of delta-groups in transit or buﬀered to be sent, but those contexts are

![Equation 183](assets/delta-state-replicated-data-types-bf24531d/eq-183.png)

![Equation 184](assets/delta-state-replicated-data-types-bf24531d/eq-184.png)

![Fig. 11](assets/delta-state-replicated-data-types-bf24531d/figure-10.png)

*Fig. 11: Dot Stores.*

, v) ∈m}

![Equation 185](assets/delta-state-replicated-data-types-bf24531d/eq-185.png)

transient context compression \[25\].

Dot Stores Together with a causal context, the state of a causal CRDT will use some kind of dot store, which acts as a container for data-type speciﬁc

![Equation 186](assets/delta-state-replicated-data-types-bf24531d/eq-186.png)

![Equation 187](assets/delta-state-replicated-data-types-bf24531d/eq-187.png)

![Equation 188](assets/delta-state-replicated-data-types-bf24531d/eq-188.png)

These lattices are a generalization of techniques introduced in \[23,26\]. To under-present in the dot store, some time the past, but has been removed meanwhile.

![Equation 189](assets/delta-state-replicated-data-types-bf24531d/eq-189.png)

![Equation 190](assets/delta-state-replicated-data-types-bf24531d/eq-190.png)

![Equation 191](assets/delta-state-replicated-data-types-bf24531d/eq-191.png)

![Fig. 12](assets/delta-state-replicated-data-types-bf24531d/figure-11.png)

*Fig. 12: Lattice for Causal δ-CRDTs.*

![Equation 192](assets/delta-state-replicated-data-types-bf24531d/eq-192.png)

value set is a join-semilattice, and applies the corresponding join of values for

![Equation 193](assets/delta-state-replicated-data-types-bf24531d/eq-193.png)

![Equation 194](assets/delta-state-replicated-data-types-bf24531d/eq-194.png)

![Equation 195](assets/delta-state-replicated-data-types-bf24531d/eq-195.png)

Enable-Wins Flag The ﬂags are simple, yet useful, data-types that were ﬁrst will consider the ﬂag enabled if the store is not an empty set. Disabling is similar to enabling, in that all current dots are removed from the store, but no new dot

![Equation 196](assets/delta-state-replicated-data-types-bf24531d/eq-196.png)

![Equation 197](assets/delta-state-replicated-data-types-bf24531d/eq-197.png)

![Equation 198](assets/delta-state-replicated-data-types-bf24531d/eq-198.png)

![Equation 199](assets/delta-state-replicated-data-types-bf24531d/eq-199.png)

![Fig. 13](assets/delta-state-replicated-data-types-bf24531d/figure-12.png)

![Fig. 14](assets/delta-state-replicated-data-types-bf24531d/figure-13.png)

*Fig. 14: δ-CRDT Multi-value register, replica i.*

![Equation 200](assets/delta-state-replicated-data-types-bf24531d/eq-200.png)

Multi-Value Register A multi-value register supports read and write opwrite will overwrite all those values. This data-type captures the semantics of the context. A clear operation simply removes current dots, leaving the register in the initial empty state. Reading simply returns all values mapped in the store.

![Equation 201](assets/delta-state-replicated-data-types-bf24531d/eq-201.png)

![Equation 202](assets/delta-state-replicated-data-types-bf24531d/eq-202.png)

![Equation 203](assets/delta-state-replicated-data-types-bf24531d/eq-203.png)

![Equation 204](assets/delta-state-replicated-data-types-bf24531d/eq-204.png)

Add-Wins Set In an add-wins set removals do not aﬀect elements that have been concurrently added. In this sense, under concurrent updates, an add will as a map from elements to enable-wins ﬂags, but with a single common causal context, and keeping only elements mapped to an enabled ﬂag.

![Equation 205](assets/delta-state-replicated-data-types-bf24531d/eq-205.png)

![Equation 206](assets/delta-state-replicated-data-types-bf24531d/eq-206.png)

![Fig. 15](assets/delta-state-replicated-data-types-bf24531d/figure-14.png)

![Fig. 16](assets/delta-state-replicated-data-types-bf24531d/figure-15.png)

*Fig. 16: δ-CRDT Remove-wins set, replica i.*

![Equation 207](assets/delta-state-replicated-data-types-bf24531d/eq-207.png)

![Equation 208](assets/delta-state-replicated-data-types-bf24531d/eq-208.png)

![Equation 209](assets/delta-state-replicated-data-types-bf24531d/eq-209.png)

are kept in the map, the set of elements corresponds to the map domain.

![Equation 210](assets/delta-state-replicated-data-types-bf24531d/eq-210.png)

mentation in Figure 16 uses a map from elements to a nested map from booleans

![Equation 211](assets/delta-state-replicated-data-types-bf24531d/eq-211.png)

![Equation 212](assets/delta-state-replicated-data-types-bf24531d/eq-212.png)

![Equation 213](assets/delta-state-replicated-data-types-bf24531d/eq-213.png)

![Equation 214](assets/delta-state-replicated-data-types-bf24531d/eq-214.png)

A Map Embedding Causal δ-CRDTs. Maps are important composition creation of a map that allows removal of entries and supports recursive composition is not trivial. Riak 2.0 introduced a map design that provides a clear

![Equation 215](assets/delta-state-replicated-data-types-bf24531d/eq-215.png)

![Equation 216](assets/delta-state-replicated-data-types-bf24531d/eq-216.png)

![Fig. 17](assets/delta-state-replicated-data-types-bf24531d/figure-16.png)

![Equation 217](assets/delta-state-replicated-data-types-bf24531d/eq-217.png)

observed-remove semantics: a remove can be seen as an “undo” of all operations to the design is to enable removal of keys to aﬀect (and remember) the dots entries previously removed does not introduce anomalies. In order to obtain the desired semantics it is not possible to simply map keys to causal CRDTs having their own causal contexts. Doing so would introduce contexts of the re-created entries would start again at their bottom state. The

![Equation 218](assets/delta-state-replicated-data-types-bf24531d/eq-218.png)

![Equation 219](assets/delta-state-replicated-data-types-bf24531d/eq-219.png)

![Equation 220](assets/delta-state-replicated-data-types-bf24531d/eq-220.png)

![Equation 221](assets/delta-state-replicated-data-types-bf24531d/eq-221.png)

![Equation 222](assets/delta-state-replicated-data-types-bf24531d/eq-222.png)

![Equation 223](assets/delta-state-replicated-data-types-bf24531d/eq-223.png)

![Equation 224](assets/delta-state-replicated-data-types-bf24531d/eq-224.png)

![Equation 225](assets/delta-state-replicated-data-types-bf24531d/eq-225.png)

![Equation 226](assets/delta-state-replicated-data-types-bf24531d/eq-226.png)

![Equation 227](assets/delta-state-replicated-data-types-bf24531d/eq-227.png)

![Equation 228](assets/delta-state-replicated-data-types-bf24531d/eq-228.png)

![Equation 229](assets/delta-state-replicated-data-types-bf24531d/eq-229.png)

![Equation 230](assets/delta-state-replicated-data-types-bf24531d/eq-230.png)

![Equation 231](assets/delta-state-replicated-data-types-bf24531d/eq-231.png)

![Equation 232](assets/delta-state-replicated-data-types-bf24531d/eq-232.png)

![Equation 233](assets/delta-state-replicated-data-types-bf24531d/eq-233.png)

progress in the lattice order by joining other values, and are only accessible by special threshold reads.

![Equation 234](assets/delta-state-replicated-data-types-bf24531d/eq-234.png)

A key feature of δ-CRDT is message size reduction and coalescing, using smallsized deltas. The general old idea of using diﬀerences between things, called method for non-optimized OR-set CRDT \[4\] is presented, where delta informaprotocol, as opposed to normal states in the semilattice. No generic framework ments. Though pure operation-based CRDTs allow for compact states and are exactly-once reliable delivery and membership information, and impose more quires more coordination than our gossip approach for causally consistent delta dissemination, and can stall dissemination.

![Equation 235](assets/delta-state-replicated-data-types-bf24531d/eq-235.png)

![Equation 236](assets/delta-state-replicated-data-types-bf24531d/eq-236.png)

![Equation 237](assets/delta-state-replicated-data-types-bf24531d/eq-237.png)

![Equation 238](assets/delta-state-replicated-data-types-bf24531d/eq-238.png)

![Equation 239](assets/delta-state-replicated-data-types-bf24531d/eq-239.png)

![Equation 240](assets/delta-state-replicated-data-types-bf24531d/eq-240.png)

![Equation 241](assets/delta-state-replicated-data-types-bf24531d/eq-241.png)

![Equation 242](assets/delta-state-replicated-data-types-bf24531d/eq-242.png)

![Equation 243](assets/delta-state-replicated-data-types-bf24531d/eq-243.png)

State-based CRDT are always designed to be causally consistent \[10,5\]. Opti-

![Equation 244](assets/delta-state-replicated-data-types-bf24531d/eq-244.png)

![Equation 245](assets/delta-state-replicated-data-types-bf24531d/eq-245.png)

![Equation 246](assets/delta-state-replicated-data-types-bf24531d/eq-246.png)

![Equation 247](assets/delta-state-replicated-data-types-bf24531d/eq-247.png)

eﬃciency when gaps are absent.

![Equation 248](assets/delta-state-replicated-data-types-bf24531d/eq-248.png)

We introduced the new concept of δ-CRDTs and devised delta-mutators over can mimic the behavior of operation-based CRDTs, by shipping individual deltas on the ﬂy but with weaker guarantees from the dissemination layer.

![Equation 249](assets/delta-state-replicated-data-types-bf24531d/eq-249.png)

![Equation 250](assets/delta-state-replicated-data-types-bf24531d/eq-250.png)

![Equation 251](assets/delta-state-replicated-data-types-bf24531d/eq-251.png)

![Equation 252](assets/delta-state-replicated-data-types-bf24531d/eq-252.png)

References

![Equation 253](assets/delta-state-replicated-data-types-bf24531d/eq-253.png)

![Equation 254](assets/delta-state-replicated-data-types-bf24531d/eq-254.png)

![Equation 255](assets/delta-state-replicated-data-types-bf24531d/eq-255.png)

![Equation 256](assets/delta-state-replicated-data-types-bf24531d/eq-256.png)

types. In D´efago, X., Petit, F., Villain, V., eds.: Int. Symp. on Stabilization, Safety,

![Equation 257](assets/delta-state-replicated-data-types-bf24531d/eq-257.png)

`http://www.infoq.com/presentations/crdt-soundcloud` lot of Minions. URL `http://highscalability.com/blog/2014/10/13` (Retrieved `http://www.erlang-factory.com/euc2015/michael-owen` 14. Baquero, C.: Delta-enabled-crdts. URL `http://github.com/CBaquero/delta-enabled-crdts` ACM (2014) 271–284 17. Basho: Riak datatypes. URL `http://github.com/basho` (Retrieved 22-dec-2015)

![Equation 258](assets/delta-state-replicated-data-types-bf24531d/eq-258.png)

![Equation 259](assets/delta-state-replicated-data-types-bf24531d/eq-259.png)

![Equation 260](assets/delta-state-replicated-data-types-bf24531d/eq-260.png)

![Equation 261](assets/delta-state-replicated-data-types-bf24531d/eq-261.png)

![Equation 262](assets/delta-state-replicated-data-types-bf24531d/eq-262.png)

![Equation 263](assets/delta-state-replicated-data-types-bf24531d/eq-263.png)

![Equation 264](assets/delta-state-replicated-data-types-bf24531d/eq-264.png)

![Equation 265](assets/delta-state-replicated-data-types-bf24531d/eq-265.png)

![Equation 266](assets/delta-state-replicated-data-types-bf24531d/eq-266.png)

![Equation 267](assets/delta-state-replicated-data-types-bf24531d/eq-267.png)

![Equation 268](assets/delta-state-replicated-data-types-bf24531d/eq-268.png)

`https://aphyr.com/posts/299-the-trouble-with-timestamps` 21. Basho: Riak 1.4. URL `https://github.com/basho/riak/blob/1.4/RELEASE-NOTES.md` `http://www.datastax.com/dev/blog/whats-new-in-cassandra-2-1-a-better-implementation-of-counter` Rocquencourt, France (October 2012)

![Equation 269](assets/delta-state-replicated-data-types-bf24531d/eq-269.png)

![Equation 270](assets/delta-state-replicated-data-types-bf24531d/eq-270.png)

![Equation 271](assets/delta-state-replicated-data-types-bf24531d/eq-271.png)

![Equation 272](assets/delta-state-replicated-data-types-bf24531d/eq-272.png)

![Equation 273](assets/delta-state-replicated-data-types-bf24531d/eq-273.png)

![Equation 274](assets/delta-state-replicated-data-types-bf24531d/eq-274.png)

![Equation 275](assets/delta-state-replicated-data-types-bf24531d/eq-275.png)

![Equation 276](assets/delta-state-replicated-data-types-bf24531d/eq-276.png)

![Equation 277](assets/delta-state-replicated-data-types-bf24531d/eq-277.png)

![Equation 278](assets/delta-state-replicated-data-types-bf24531d/eq-278.png)

![Equation 279](assets/delta-state-replicated-data-types-bf24531d/eq-279.png)

![Equation 280](assets/delta-state-replicated-data-types-bf24531d/eq-280.png)

![Equation 281](assets/delta-state-replicated-data-types-bf24531d/eq-281.png)

![Equation 282](assets/delta-state-replicated-data-types-bf24531d/eq-282.png)

![Equation 283](assets/delta-state-replicated-data-types-bf24531d/eq-283.png)
