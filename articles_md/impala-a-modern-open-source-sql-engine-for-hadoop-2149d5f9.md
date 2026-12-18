---
title: "Impala: A Modern, Open-Source SQL Engine for Hadoop"
source: "Data Warehousing & Data Engineering Papers"
source_id: "data-warehousing-engineering-papers"
category: "paper"
url: "http://cidrdb.org/cidr2015/Papers/CIDR15_Paper28.pdf"
author: ""
published: "2015"
fetched_at: "2026-12-17T05:12:47+00:00"
tags: []
---

# Impala: A Modern, Open-Source SQL Engine for Hadoop

_Original: http://cidrdb.org/cidr2015/Papers/CIDR15_Paper28.pdf_

Marcel Kornacker Alexander Behm Victor Bittorf Taras Bobrovytsky Casey Ching Alan Choi Justin Erickson Martin Grund Daniel Hecht Matthew Jacobs Ishaan Joshi Lenni Kuff Dileep Kumar Alex Leblang Nong Li Ippokratis Pandis Henry Robinson David Rorke Silvius Rus John Russell Dimitris Tsirogiannis Skye Wanderman-Milne Michael Yoder

Cloudera http://impala.io/

## ABSTRACT

![Equation 1](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/eq-01.png)

## 1. INTRODUCTION

## 2. USER VIEW OF IMPALA

![Equation 2](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/eq-02.png)

![Equation 3](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/eq-03.png)

### 2.1 Physical schema design

CREATE TABLE T (...) PARTITIONED BY (day int, month int) LOCATION ’\<hdfs-path\>’ STORED AS PARQUET; \<root\>/day=17/month=2/ CREATE TABLE ALTER TABLE ALTER TABLE PARTITION(day=17, month=2) SET FILEFORMAT `PARQUET`

ALTER TABLE DROP PAR- COMPUTE STATS \<table\> statement, which instructs Impala

![Equation 4](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/eq-04.png)

### 2.2 SQL Support

SELECT ... INSERT INTO ...

## 3. ARCHITECTURE

![Figure 1](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/figure-01.png)

*Figure 1: Impala is a distributed query processing system for the Hadoop ecosystem. This ﬁgure also shows the ﬂow during query processing.*

### 3.1 State distribution

![Equation 5](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/eq-05.png)

![Equation 6](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/eq-06.png)

### 3.2 Catalog service

## 4. FRONTEND

![Figure 2](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/figure-02.png)

Single-Node

TopN

Plan

Agg

Scan: t3

HashJoin

Scan: t2

HashJoin

Scan: t1

*Figure 2: Example of the two phase query optimization.*

![Equation 7](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/eq-07.png)

## 5. BACKEND

![Figure 3](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/figure-03.png)

![Equation 8](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/eq-08.png)

### 5.1 Runtime Code Generation

![Figure 4](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/figure-04.png)

![Equation 9](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/eq-09.png)

### 5.2 I/O Management

![Equation 10](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/eq-10.png)

### 5.3 Storage Formats

![Figure 5](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/figure-05.png)

*Figure 5: (Left) Comparison of the compression ratio of popular combinations of ﬁle formats and compression. (Right) Comparison of the query eﬃciency of plain text, SEQUENCE, RC, and Parquet in Impala.*

## 6. RESOURCE/WORKLOAD MANAGEMENT

![Equation 11](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/eq-11.png)

### 6.1 Llama and YARN

### 6.2 Admission Control

![Equation 12](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/eq-12.png)

## 7. EVALUATION

![Figure 6](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/figure-06.png)

![Equation 13](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/eq-13.png)

### 7.1 Experimental setup

### 7.2 Single User Performance

### 7.3 Mutli-User Performance

### 7.4 Comparing against a commercial RDBMS

## 8. ROADMAP

![Figure 7](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/figure-07.png)

*Figure 7: Comparison of query response times and throughput on multi-user runs.*

![Figure 8](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/figure-08.png)

*Figure 8: Comparison of the performance of Impala and a commercial analytic RDBMS.*

![Equation 14](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/eq-14.png)

### 8.1 Additional SQL Support

`MINUS INTERSECT ROLLUP` GROUPING SET

### 8.2 Additional Performance Enhancements

### 8.3 Metadata and Statistics Collection

### 8.4 Automated Data Conversion

![Equation 15](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/eq-15.png)

### 8.5 Resource Management

### 8.6 Support for Remote Data Storage

## References

![Equation 16](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/eq-16.png)

![Equation 17](assets/impala-a-modern-open-source-sql-engine-for-hadoop-2149d5f9/eq-17.png)

## 9. CONCLUSION
