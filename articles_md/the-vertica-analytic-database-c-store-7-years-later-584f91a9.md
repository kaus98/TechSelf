---
title: "The Vertica Analytic Database: C-Store 7 Years Later"
source: "Data Warehousing & Data Engineering Papers"
source_id: "data-warehousing-engineering-papers"
category: "paper"
url: "http://www.vldb.org/pvldb/vol5/p1790_andrewlamb_vldb2012.pdf"
author: ""
published: "2012"
fetched_at: "2026-12-17T05:12:53+00:00"
tags: []
---

# The Vertica Analytic Database: C-Store 7 Years Later

_Original: http://www.vldb.org/pvldb/vol5/p1790_andrewlamb_vldb2012.pdf_

Andrew Lamb, Matt Fuller, Ramakrishna Varadarajan Nga Tran, Ben Vandiver, Lyric Doshi, Chuck Bear Vertica Systems, An HP Company Cambridge, MA

{alamb, mfuller, rvaradarajan, ntran, bvandiver, ldoshi, cbear} @vertica.com

## ABSTRACT

![Equation 1](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-01.png)

## 1. INTRODUCTION

![Equation 2](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-02.png)

## 2. BACKGROUND

### 2.1 Design Overview

#### 2.1.1 Design Goals

### 3.1 Projections

![Equation 3](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-03.png)

### 3.2 Join Indexes

### 3.3 Prejoin Projections

![Equation 4](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-04.png)

## 3. DATA MODEL

## 	A

  	A A BC

##   A

## A C

D DD EFC DD D

D DD EFC DD D

 D 	 D 

 D 	 D 

  D 

  D 

 !AA D DD

 !AA D DD

  "F DD D

  "F DD D

D  "F D D

D  "F D D

DD DD EFC D 

DD DD EFC D 

## BCAADE

## CEFAE

A 	A BC  

![Figure 1](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/figure-01.png)

### 3.4 Encoding and Compression

![Equation 5](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-05.png)

#### 3.4.1 Encoding Types

![Equation 6](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-06.png)

![Equation 7](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-07.png)

![Equation 8](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-08.png)

![Equation 9](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-09.png)

![Equation 10](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-10.png)

![Equation 11](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-11.png)

### 3.5 Partitioning

![Equation 12](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-12.png)

CREATE TABLE ... PARTITION BY \<expr\>

![Equation 13](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-13.png)

![Equation 14](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-14.png)

### 3.6 Segmentation: Cluster Distribution

CREATE PROJECTION ... SEGMENTED BY

### 3.7 Read and Write Optimized Stores

#### 3.7.1 Data Modifications and Delete Vectors

## 

## 

## 

## 

## 

## 



AE%DCC



ABCCDCC



ABCDCC



AEDCC



AEFDCC



ABC"DCC



AECDCC

![Figure 2](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/figure-02.png)

![Equation 15](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-15.png)

## 4. TUPLE MOVER

![Equation 16](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-16.png)

![Equation 17](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-17.png)

![Equation 18](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-18.png)

![Equation 19](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-19.png)

EXTRACT MONTH, YEAR FROM TIMESTAMP HASH(cid)

![Table 1](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/table-01.png)

![Equation 20](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-20.png)

![Equation 21](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-21.png)

![Table 2](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/table-02.png)

![Equation 22](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-22.png)

## 5. UPDATES AND TRANSACTIONS

![Equation 23](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-23.png)

### 5.1 Epoch Management

![Equation 24](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-24.png)

### 5.2 Tolerating Failures

![Equation 25](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-25.png)

## 6. QUERY EXECUTION 6.1 Query Operators and Plan Format

![Equation 26](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-26.png)

INSERT ... SELECT ...

![Equation 27](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-27.png)

### 5.3 Cluster Integrity

## E

*C	BCCCE*

**E**D FEE

![Figure 3](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/figure-03.png)

![Equation 28](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-28.png)

4. ExprEval: Evaluate an expression

5. Sort: Sorts incoming data, externalizing if needed.

![Equation 29](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-29.png)

![Equation 30](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-30.png)

![Equation 31](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-31.png)

![Equation 32](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-32.png)

### 6.2 Query Optimization

![Equation 33](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-33.png)

### 6.3 Automatic Physical Design

## 7. USER EXPERIENCE

![Equation 34](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-34.png)

![Table 3](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/table-03.png)

![Table 4](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/table-04.png)

![Equation 35](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-35.png)

![Equation 36](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-36.png)

*8.2.2* *200M Customer Records*

![Equation 37](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-37.png)

## 8. PERFORMANCE MEASUREMENTS

### 8.1 C-Store

### 8.2 Compression

*8.2.1* *1M Random Integers*

## 9. RELATED WORK

![Equation 38](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-38.png)

## 10. CONCLUSIONS

![Equation 39](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-39.png)

![Equation 40](assets/the-vertica-analytic-database-c-store-7-years-later-584f91a9/eq-40.png)

## 11. ACKNOWLEDGMENTS

## 12. REFERENCES

`http://www.actian.com/products/vectorwise` `http://www.infobright.com/` `http://www.postgresql.org/`
