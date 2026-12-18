---
title: "Mesa: Geo-Replicated, Near Real-Time, Scalable Data Warehousing"
source: "Data Warehousing & Data Engineering Papers"
source_id: "data-warehousing-engineering-papers"
category: "paper"
url: "https://research.google.com/pubs/archive/42851.pdf"
author: ""
published: "2014"
fetched_at: "2026-12-17T05:12:37+00:00"
tags: []
---

# Mesa: Geo-Replicated, Near Real-Time, Scalable Data Warehousing

_Original: https://research.google.com/pubs/archive/42851.pdf_

Ashish Gupta, Fan Yang, Jason Govig, Adam Kirsch, Kelvin Chan Kevin Lai, Shuo Wu, Sandeep Govind Dhoot, Abhilash Rajesh Kumar, Ankur Agiwal Sanjay Bhansali, Mingsheng Hong, Jamie Cameron, Masood Siddiqi, David Jones Jeff Shute, Andrey Gubarev, Shivakumar Venkataraman, Divyakant Agrawal Google, Inc.

## ABSTRACT

![Equation 1](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-01.png)

## 1. INTRODUCTION

*Consistency and Correctness.* *Near Real-Time Update Throughput.* *Query Performance.* *Online Data and Metadata Transformation.* In order

![Equation 2](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-02.png)

![Equation 3](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-03.png)

## 2. MESA STORAGE SUBSYSTEM

![Equation 4](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-04.png)

![Figure 1](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/figure-01.png)

![Equation 5](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-05.png)

![Figure 2](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/figure-02.png)

![Equation 6](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-06.png)

![Equation 7](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-07.png)

### 2.1 The Data Model

![Equation 8](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-08.png)

### 2.2 Updates and Queries

AdvertiserId PublisherId SELECT SUM(Clicks), SUM(Cost) GROUP BY AdvertiserId, Country

![Equation 9](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-09.png)

### 2.3 Versioned Data Management

![Equation 10](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-10.png)

### 2.4 Physical Data and Index Formats

## 3. MESA SYSTEM ARCHITECTURE

### 3.1 Single Datacenter Instance

#### 3.1.1 Update/Maintenance Subsystem

![Equation 11](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-11.png)

![Equation 12](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-12.png)

#### 3.1.2 Query Subsystem

### 3.2 Multi-Datacenter Deployment

#### 3.2.1 Consistent Update Mechanism

![Equation 13](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-13.png)

#### 3.2.2 New Mesa Instances

### 4.2 Parallelizing Worker Operation

![Equation 14](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-14.png)

## 4. ENHANCEMENTS

### 4.1 Query Server Performance Optimizations

![Equation 15](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-15.png)

### 4.3 Schema Changes in Mesa

### 4.4 Mitigating Data Corruption Problems

## 5. EXPERIENCES & LESSONS LEARNED

![Equation 16](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-16.png)

*Distribution, Parallelism, and Cloud Computing.*

*Modularity, Abstraction and Layered Architecture.* *Capacity Planning.* *Application Level Assumptions.*

*Data Corruption and Component Failures.* *Testing and Incremental Deployment.*

![Equation 17](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-17.png)

## 6. MESA PRODUCTION METRICS

![Figure 7](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/figure-03.png)

![Figure 8](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/figure-04.png)

![Equation 18](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-18.png)

![Figure 9](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/figure-05.png)

![Figure 10](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/figure-06.png)

![Figure 11](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/figure-07.png)

![Equation 19](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-19.png)

### 6.1 Update Processing

![Equation 20](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-20.png)

### 6.2 Query Processing

![Equation 21](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-21.png)

### 6.3 Growth

![Equation 22](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-22.png)

## 7. RELATED WORK

## 8. CONCLUSIONS

## 9. ACKNOWLEDGMENTS

## 10. REFERENCES

![Equation 23](assets/mesa-geo-replicated-near-real-time-scalable-data-warehousing-bd3ce595/eq-23.png)

`http://hbase.apache.org/` `http://en.wikipedia.org/wiki/LevelDB` http:www.mysql.com `http://www.project-voldemort.com/voldemort/` `http://www.saphana.com/welcome`

`http://goo.gl/pF6kmz`
