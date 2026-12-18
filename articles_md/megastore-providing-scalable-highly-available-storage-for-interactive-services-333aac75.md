---
title: "Megastore: Providing Scalable, Highly Available Storage for Interactive Services"
source: "Data Warehousing & Data Engineering Papers"
source_id: "data-warehousing-engineering-papers"
category: "paper"
url: "http://www.cidrdb.org/cidr2011/Papers/CIDR11_Paper32.pdf"
author: ""
published: "2011"
fetched_at: "2026-12-17T05:13:26+00:00"
tags: []
---

# Megastore: Providing Scalable, Highly Available Storage for Interactive Services

_Original: http://www.cidrdb.org/cidr2011/Papers/CIDR11_Paper32.pdf_

Jason Baker, Chris Bond, James C. Corbett, JJ Furman, Andrey Khorlin, James Larson, Jean-Michel L ́eon, Yawei Li, Alexander Lloyd, Vadim Yushprakh Google, Inc.

{jasonbaker,chrisbond,jcorbett,jfurman,akhorlin,jimlarson,jm,yaweili,alloyd,vadimy}@google.com

## ABSTRACT

![Equation 1](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-01.png)

## Categories and Subject Descriptors

## General Terms

## Keywords

## 1. INTRODUCTION

*Biennial Conference on Innovative Data Systems Research (CIDR ’11)*

![Equation 2](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-02.png)

## 2. TOWARD AVAILABILITY AND SCALE

### 2.1 Replication

#### 2.1.1 Strategies

#### 2.1.2 Enter Paxos

### 2.2 Partitioning and Locality

#### 2.2.1 Entity Groups

![Equation 3](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-03.png)

![Equation 4](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-04.png)

#### 2.2.3 Physical Layout

![Equation 5](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-05.png)

#### 2.2.2 Selecting Entity Group Boundaries

## 3. A TOUR OF MEGASTORE

![Equation 6](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-06.png)

### 3.1 API Design Philosophy

![Equation 7](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-07.png)

![Figure 3](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/figure-01.png)

![Equation 8](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-08.png)

### 3.2 Data Model

ENTITY GROUP KEY User Photo Photo.tag

#### 3.2.1 Pre-Joining with Keys

user id IN TABLE User

#### 3.2.2 Indexes

Megastore oﬀers additional indexing features:

*3.2.2.1* *Storing Clause.*

![Figure 4](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/figure-02.png)

![Equation 9](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-09.png)

*3.2.2.2* *Repeated Indexes.* PhotosByTag

*3.2.2.3* *Inline Indexes.*

#### 3.2.3 Mapping to Bigtable

### 3.3 Transactions and Concurrency Control

#### 3.3.1 Queues

![Equation 10](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-10.png)

![Figure 2](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/figure-03.png)

![Equation 11](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-11.png)

![Equation 12](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-12.png)

#### 3.3.2 Two-Phase Commit

### 3.4 Other Features

## 4. REPLICATION

### 4.1 Overview

### 4.2 Brief Summary of Paxos

### 4.3 Master-Based Approaches

### 4.4 Megastore’s Approach

#### 4.4.1 Fast Reads

![Equation 13](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-13.png)

![Equation 14](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-14.png)

#### 4.4.2 Fast Writes

![Equation 15](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-15.png)

#### 4.4.3 Replica Types

### 4.5 Architecture

### 4.6 Data Structures and Algorithms

#### 4.6.1 Replicated Logs

#### 4.6.2 Reads

*Figure 6: Write Ahead Log*

![Figure 7](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/figure-04.png)

![Equation 16](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-16.png)

![Equation 17](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-17.png)

#### 4.6.3 Writes

Client

![Figure 8](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/figure-05.png)

Coordinator C

Accept Leader

have faced this condition only a handful of times.

#### 4.7.2 Validation Races

![Equation 18](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-18.png)

Apply

### 4.7 Coordinator Availability

#### 4.7.1 Failure Detection

### 4.8 Write Throughput

### 4.9 Operational Issues

![Figure 9](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/figure-06.png)

![Figure 10](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/figure-07.png)

![Equation 19](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-19.png)

![Equation 20](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-20.png)

### 4.10 Production Metrics

## 5. EXPERIENCE

![Equation 21](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-21.png)

## 6. RELATED WORK

## 7. CONCLUSION

## 8. ACKNOWLEDGMENTS

![Equation 22](assets/megastore-providing-scalable-highly-available-storage-for-interactive-services-333aac75/eq-22.png)

## 9. REFERENCES
