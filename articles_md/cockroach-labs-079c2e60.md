---
title: "Cockroach Labs"
source: "Cockroach Labs Blog"
source_id: "cockroach-labs-blog"
category: "company"
url: "https://www.cockroachlabs.com/blog/engineering/"
author: ""
published: "2026-10-09"
fetched_at: "2026-12-15T06:14:05+00:00"
tags: []
---

# Cockroach Labs

_Original: https://www.cockroachlabs.com/blog/engineering/_

Blog

![Five months treating bugs like patients and coding agents like a medical team](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2F4BMGkirUxpMwHdJOtMyCl7%2Fbc2075fef36950ecdbb9ab142010810f%2Fimage.jpg&w=3840&q=75)

Engineering

## Five months treating bugs like patients and coding agents like a medical team

Cockroach Labs built MOLT Sinai, an AI coding “teaching hospital” designed to prioritize quality over raw speed. Its agents delivered IBM Db2 migration support in under two days—and went on to merge more than 1,200 production-grade pull requests in five months.

![adam-sotrm](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2F2ubnSmGR4TWZ3spAfnrqw%2F86f478597fe5c9135a323aa5bc52b691%2Fadam-sotrm.avif&w=640&q=75)

Adam Storm

October 9, 2026

[View all](https://www.cockroachlabs.com/blog/)[Engineering](https://www.cockroachlabs.com/blog/engineering/)[Customer Stories](https://www.cockroachlabs.com/tags/customer-stories/)[Company + Culture](https://www.cockroachlabs.com/blog/culture/)[Product](https://www.cockroachlabs.com/blog/product/)[AI](https://www.cockroachlabs.com/blog/ai/)

[![Satellites connected across Earth by illuminated data pathways, representing distributed database coordination, resilience, and data movement in orbital computing.](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2F3DASlh0HpKesMTHB26GIRi%2Ffb48bcde8ec9ace1b47af9fd66adbfad%2FCockroachDB_Orbital_Computing_and_Distributed_Databases_BLOG.png&w=3840&q=75)](https://www.cockroachlabs.com/blog/orbital-computing-distributed-databases/)

Engineering

The Database at 550 Kilometers: What Orbital Computing Means for Distributed Databases

In Ashburn, Virginia, a row of servers draws 40 megawatts from the grid and exhales it as heat.

![Isaac Wong](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2F2ufLeWF3rIcCrdPhm0lZ2n%2Fdbe4574ea98e691027e408d68a59f421%2FIsaac_Wong.png&w=640&q=75)

Isaac Wong

August 6, 2026

[![Three cars on the road](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2F7hXcz7jPQm5jDmTcLO2zJK%2F82ba160f7e2b3e535c1492c65eba11c7%2Fvehicle-search-sql-vector-embeddings-thumbnail.png&w=3840&q=75)](https://www.cockroachlabs.com/blog/vehicle-search-sql-vector-embeddings/)

ai

Scale & Resilience

Engineering

Vehicle Search with SQL and Vector Embeddings

"I'll know it when I see it" is the classic car buyer's line, but it's also the one thing old-school search bars totally fail to deliver. Traditional keyword search fails when a customer wants a car that "looks like this photo from Fast and Furious." This is where vector search comes in, transforming unstructured data into mathematical vectors to find semantically similar items.

![Headshot of Alejandro Infanzon, Solutions Architect at Cockroach Labs.](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2F5F2eqpBArAPhK1ZkYrH2IY%2Fc33d2190e94a1c3292886d29361c5f6f%2Falejandro-infanzon.jpg&w=640&q=75)

Alejandro Infanzon

January 27, 2026

[![A background of pebbles](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2F6lb4k4FKkZJDtna56DucKH%2Faa955df68f06d42bbeee9657fc2cd290%2Fvalue-separation-pebble.png&w=3840&q=75)](https://www.cockroachlabs.com/blog/value-separation-pebble-optimization/)

Engineering

Value Separation in Pebble: Storage Engine Optimization

At its foundation, CockroachDB depends on a key-value storage engine called Pebble. In CockroachDB v25.4, the storage team introduced value separation within Pebble: an optimization that improves compaction efficiency for many workloads. Value separation increases the throughput of the core of CockroachDB, the storage engine, by up to ~50%, depending on the workload, through algorithmic improvements. It reduces redundant I/O, reducing cost-to-serve at scale. We’ll look at how Pebble represents data today, what’s changed, and how that translates to database efficiency.

![Photo of Jackson Owens, Sr. Staff Software Engineer](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2Fu70idO01lYiWzqfVWImN7%2Fe4ee149746fbd76118761c9c4aed0bf7%2Fjackson-owens.jpg&w=1080&q=75)

Jackson Owens

January 13, 2026

[![Image of a brain made up of vertices](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2F1J1sUqBWtlLM0gCp5WI4We%2F27fc5a3b9c537a4446c3e5b572b0c315%2Fvector-indexing-blog-thumbnail.png&w=3840&q=75)](https://www.cockroachlabs.com/blog/cspann-real-time-indexing-billions-vectors/)

Engineering

ai

Product

Real-Time Indexing for Billions of Vectors: How we built fast, fresh vector indexing at scale in CockroachDB

Read on to learn how we combined recent academic research with practical engineering to solve the semantic search problem at massive scale, with fresh, real-time results, by leveraging CockroachDB’s unique distributed architecture.

![T03GD9U3D-U8QKU7E07-42677f767f68-512](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2F1no9BM4pImQrtWF0AlFXhg%2F9bfaba285126afe836c9bb12041b78fd%2FT03GD9U3D-U8QKU7E07-42677f767f68-512.jpg&w=1080&q=75)

Andy Kimball

June 23, 2025

[![A text editor with a chat bubble that has three dots and a chat bubble with "AI."](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2F5eg3ErfcPE72PL3CXz9byw%2F6ce4816fce53b0d3f79bb5686f881775%2Fcockroachdb-ai-use-case-rag-chatbot.png&w=3840&q=75)](https://www.cockroachlabs.com/blog/tutorial-rag-with-cockroachdb/)

ai

Database Modernization

Engineering

Tutorial: Augment your AI use case with RAG on CockroachDB

In this blog post, we dive into the significance and benefits of RAG applications first. Then we explore the advantages of leveraging CockroachDB, a highly scalable and resilient distributed SQL database, as the foundation for building efficient and robust RAG applications. To illustrate the practical implementation, I’ve created a knowledge base chatbot.

![A headshot of Jessie Lin, Staff Enterprise Architect, at Cockroach Labs.](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2F5jF0N3tp0trYaEp4djtZMQ%2F00c22a60cde7435e85bcea59433e7319%2Fjessie-lin.jpg&w=750&q=75)

Jessie Lin

June 13, 2025

[![People running a race through the mud.](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2FDxyiJDRSvJj4734ff8OMK%2Ff2a58a38423f7e2ad3163cba880784e3%2Fstress-testing-cockroachdb-resilience-blog-header.png&w=3840&q=75)](https://www.cockroachlabs.com/blog/stress-testing-cockroachdb-resilience/)

Database Modernization

Scale & Resilience

Engineering

Ideal isn’t real: Stress testing CockroachDB’s resilience

In today’s always-on, global applications, raw speed is no longer enough. Modern enterprises demand not only blistering transaction rates but also unwavering stability when the unexpected strikes; whether that’s a network hiccup, a failing disk, or an entire data center going dark. With organizations averaging 86 outages a year, failures are the norm today. But traditional benchmarks like TPC-C only tell you how fast a database runs in perfect conditions, or sunny days. They leave out the more important story of what happens when things go wrong.

![A photo of Dipti Joshi, Staff Product Manager](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2FrslslsgccYUKhFhOFaNQ2%2F1f090817d68de16567c65458c47b9b8f%2Fdipti_joshi.jpeg&w=1920&q=75)

Dipti Joshi

June 11, 2025

[![The CockroachDB logo with the words "CockroachDB 25.2"](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2F2ufSoh7SnVNLI3VflxwUBU%2Ff6aecc2c71c88a5202c437a5fe1494f4%2Fcockroachdb-decade-innovation-252-vector-indexing-blog-header.png&w=3840&q=75)](https://www.cockroachlabs.com/blog/cockroachdb-252-performance-vector-indexing/)

Engineering

Product

ai

CockroachDB 25.2: Celebrating a decade of innovation with enhanced performance, vector indexing, and more

A few months ago Cockroach Labs turned 10, and this release celebrates 10 years of continuous distributed SQL innovation. We’re introducing even more performance and scalability improvements and AI vector indexing, along with many other new features and enhancements to both self-hosted and cloud offerings in the areas of change data capture (CDC), security, observability, and migrations.

![A headshot of David Bressler.](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2F4LA898DK9VdRLualRA1PFZ%2F04796c40423b48517ee2e1f3813a07a8%2FDavid-Bressler.jpg&w=3840&q=75)

David Bressler

June 3, 2025

[![A series of charts showing database performance over time against an abstract dotted background.](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2F6ICYtEx0i3xMUjYsiNTSVY%2F6dbd02e333700a32a2b6f1fff9e0afda%2FPuA_ad_image_header.png&w=3840&q=75)](https://www.cockroachlabs.com/blog/database-testing-performance-under-adversity/)

Database Modernization

Scale & Resilience

Engineering

CockroachDB Redefines Database Performance with Real-World Testing

For decades, database benchmarking has been stuck in the past. That’s why we’ve released a novel methodology for benchmarking modern databases that tests the impact of real-world conditions faced by application and infrastructure teams every day.

![Headshot of Ray Austin in front of a dark gray background](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2F6XDDcbV9bhFqp6E7VHry8o%2Fcfb2c4c04f4fb10fdf0119c6e1e14312%2Fray-austin-headshot.jpeg&w=1080&q=75)

Ray Austin

May 29, 2025

[![CockroachDB x Red Hat logos on an abstract bluish purple background](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2F5skGkhgmrjeAOaaErJX6yD%2F710b34f99e62e2f7c53e23240790aae0%2Fcockroachdb-red-hat-openshift-virtualization-tutorial.png&w=3840&q=75)](https://www.cockroachlabs.com/blog/red-hat-openshift-virtualization-tutorial/)

Database Modernization

Engineering

How to Deploy CockroachDB on Red Hat OpenShift Virtualization

This blog presents an in-depth technical blueprint for deploying CockroachDB on OpenShift Virtualization, referencing real-world validation tests, and context for our recently announced partnership with Red Hat.

![T03GD9U3D-U02G5T2CW2G-8056ce38885f-512](https://www.cockroachlabs.com/_next/image/?url=https%3A%2F%2Fimages.ctfassets.net%2F00voh0j35590%2F33JZrcOt9XWHRdj6wQgnKh%2F3c583626a163cf30b5de9ca098817769%2FT03GD9U3D-U02G5T2CW2G-8056ce38885f-512.jpeg&w=1080&q=75)

Harsh Shah

May 21, 2025

[1](https://www.cockroachlabs.com/blog/engineering/?page=1)[2](https://www.cockroachlabs.com/blog/engineering/?page=2)[3](https://www.cockroachlabs.com/blog/engineering/?page=3)[9](https://www.cockroachlabs.com/blog/engineering/?page=9)[10](https://www.cockroachlabs.com/blog/engineering/?page=10)[11](https://www.cockroachlabs.com/blog/engineering/?page=11)

Page 1 of 11
