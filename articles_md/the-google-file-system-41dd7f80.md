---
title: "The Google File System"
source: "Data Engineering Research Papers"
source_id: "data-engineering-papers"
category: "paper"
url: "https://research.google.com/archive/gfs-sosp2003.pdf"
author: ""
published: "2003"
fetched_at: "2026-12-15T09:11:32+00:00"
tags: []
---

# The Google File System

_Original: https://research.google.com/archive/gfs-sosp2003.pdf_

Sanjay Ghemawat, Howard Gobioff, and Shun-Tak Leung

Google∗

## ABSTRACT

## 1. INTRODUCTION

![Equation 1](assets/the-google-file-system-41dd7f80/eq-01.png)

## Categories and Subject Descriptors

## General Terms

## Keywords

Copyright 2003 ACM 1-58113-757-5/03/0010 ...5.00.

### 2.2 Interface

![Equation 2](assets/the-google-file-system-41dd7f80/eq-02.png)

## 2. DESIGN OVERVIEW

### 2.1 Assumptions

### 2.3 Architecture

### 2.4 Single Master

Application (file name, chunk index)

![Figure 1](assets/the-google-file-system-41dd7f80/figure-01.png)

## GFS client

(chunk handle, chunk locations)

(chunk handle, byte range)

chunk data

*Figure 1: GFS Architecture*

Legend:

Data messages Control messages

![Equation 3](assets/the-google-file-system-41dd7f80/eq-03.png)

### 2.5 Chunk Size

### 2.6 Metadata

#### 2.6.1 In-Memory Data Structures

![Table 1](assets/the-google-file-system-41dd7f80/table-01.png)

![Equation 4](assets/the-google-file-system-41dd7f80/eq-04.png)

#### 2.6.2 Chunk Locations

#### 2.6.3 Operation Log

### 2.7 Consistency Model

#### 2.7.1 Guarantees by GFS

![Equation 5](assets/the-google-file-system-41dd7f80/eq-05.png)

![Equation 6](assets/the-google-file-system-41dd7f80/eq-06.png)

#### 2.7.2 Implications for Applications

## 3. SYSTEM INTERACTIONS

### 3.1 Leases and Mutation Order

![Figure 2](assets/the-google-file-system-41dd7f80/figure-02.png)

![Equation 7](assets/the-google-file-system-41dd7f80/eq-07.png)

### 3.2 Data Flow

![Equation 8](assets/the-google-file-system-41dd7f80/eq-08.png)

### 3.3 Atomic Record Appends

![Equation 9](assets/the-google-file-system-41dd7f80/eq-09.png)

![Equation 10](assets/the-google-file-system-41dd7f80/eq-10.png)

### 3.4 Snapshot

## 4. MASTER OPERATION

### 4.1 Namespace Management and Locking

/d1/d2/.../dn/leaf /d1/d2/.../dn/leaf leaf /home/user/foo /home/user /home/user /save/user

![Equation 11](assets/the-google-file-system-41dd7f80/eq-11.png)

### 4.2 Replica Placement

### 4.3 Creation, Re-replication, Rebalancing

### 4.4 Garbage Collection

#### 4.4.1 Mechanism

#### 4.4.2 Discussion

![Equation 12](assets/the-google-file-system-41dd7f80/eq-12.png)

### 4.5 Stale Replica Detection

## 5. FAULT TOLERANCE AND DIAGNOSIS

### 5.1 High Availability

#### 5.1.1 Fast Recovery

#### 5.1.2 Chunk Replication

#### 5.1.3 Master Replication

![Equation 13](assets/the-google-file-system-41dd7f80/eq-13.png)

### 5.2 Data Integrity

### 5.3 Diagnostic Tools

![Equation 14](assets/the-google-file-system-41dd7f80/eq-14.png)

## 6. MEASUREMENTS

### 6.1 Micro-benchmarks

#### 6.1.1 Reads

![Table 2](assets/the-google-file-system-41dd7f80/table-02.png)

![Equation 15](assets/the-google-file-system-41dd7f80/eq-15.png)

![Equation 16](assets/the-google-file-system-41dd7f80/eq-16.png)

#### 6.1.2 Writes

#### 6.1.3 Record Appends

### 6.2 Real World Clusters

#### 6.2.1 Storage

#### 6.2.2 Metadata

#### 6.2.3 Read and Write Rates

![Equation 17](assets/the-google-file-system-41dd7f80/eq-17.png)

![Figure 3](assets/the-google-file-system-41dd7f80/figure-03.png)

![Table 3](assets/the-google-file-system-41dd7f80/table-03.png)

![Equation 18](assets/the-google-file-system-41dd7f80/eq-18.png)

#### 6.2.4 Master Load

### 6.3 Workload Breakdown

#### 6.3.1 Methodology and Caveats

![Equation 19](assets/the-google-file-system-41dd7f80/eq-19.png)

#### 6.2.5 Recovery Time

![Table 4](assets/the-google-file-system-41dd7f80/table-04.png)

![Table 5](assets/the-google-file-system-41dd7f80/table-05.png)

![Equation 20](assets/the-google-file-system-41dd7f80/eq-20.png)

![Equation 21](assets/the-google-file-system-41dd7f80/eq-21.png)

#### 6.3.2 Chunkserver Workload

![Table 6](assets/the-google-file-system-41dd7f80/table-06.png)

![Equation 22](assets/the-google-file-system-41dd7f80/eq-22.png)

#### 6.3.3 Appends versus Writes

#### 6.3.4 Master Workload

## 7. EXPERIENCES

![Equation 23](assets/the-google-file-system-41dd7f80/eq-23.png)

## 8. RELATED WORK

![Equation 24](assets/the-google-file-system-41dd7f80/eq-24.png)

## 9. CONCLUSIONS

![Equation 25](assets/the-google-file-system-41dd7f80/eq-25.png)

## ACKNOWLEDGMENTS

## REFERENCES

![Equation 26](assets/the-google-file-system-41dd7f80/eq-26.png)

![Equation 27](assets/the-google-file-system-41dd7f80/eq-27.png)

![Equation 28](assets/the-google-file-system-41dd7f80/eq-28.png)

![Equation 29](assets/the-google-file-system-41dd7f80/eq-29.png)
