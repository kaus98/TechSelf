---
title: "Brief History of Scaling Uber"
article: "brief-history-of-scaling-uber-a9268d37.md"
source: "High Scalability"
url: "https://highscalability.com/brief-history-of-scaling-uber/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:37:47+00:00"
---

# Summary: Brief History of Scaling Uber

## Summary
Uber scaled from its initial LAMP stack to a complex, globally operating platform handling billions of database transactions and millions of concurrent users. Key architectural shifts included moving from a two-service monolith to a microservice architecture (around 100 services by 2014) and addressing database bottlenecks by introducing Schemaless for trip data and Cassandra for other needs. These efforts allowed Uber to manage massive growth, ensuring high availability and improved engineering productivity across its expanding feature set.

## Key points
*   **Initial Stack (2009):** Classic LAMP stack, code written in Spanish.
*   **Early Architecture (Circa 2011):** Two services: Node.js ("dispatch") connected to MongoDB/Redis, and Python ("API") connected to PostgreSQL.
*   **Resiliency Layer:** "ON" (Object Node) was built between dispatch and API to withstand API disruptions.
*   **Microservices Adoption (Circa 2013):** API monolith was split into dedicated services, many utilizing Python and Tornado.
*   **Microservice Tooling:** Uber developed internal tools like Clay (Flask wrapper), TChannel (RPC protocol over Hyperbahn), Flipr (feature flagging), M3 (observability), and Jaeger (distributed tracing).
*   **Trip Database Scaling (Circa 2014):** Introduced Schemaless, an append-only sparse three-dimensional persistent hash map built on MySQL, to handle fast-growing trip data.
*   **Other Data Stores:** Cassandra was adopted to replace other data needs, including marketplace matching and dispatching databases.
*   **Dispatch Splitting (Circa 2014):** The monolithic dispatch was split into a real-time API gateway (RTAPI, built in Node.js) and the core dispatch service.

## Why it matters
Software engineers and data practitioners should care because this outlines a comprehensive, real-world journey from monolithic scaling to distributed microservices, detailing the specific technologies and internal tooling required to manage complexity at massive scale.
