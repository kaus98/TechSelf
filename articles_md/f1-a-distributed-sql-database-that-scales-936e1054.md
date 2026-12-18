---
title: "F1: A Distributed SQL Database That Scales"
source: "Data Warehousing & Data Engineering Papers"
source_id: "data-warehousing-engineering-papers"
category: "paper"
url: "https://research.google.com/pubs/archive/41344.pdf"
author: ""
published: "2013"
fetched_at: "2026-12-17T05:12:42+00:00"
tags: []
---

# F1: A Distributed SQL Database That Scales

_Original: https://research.google.com/pubs/archive/41344.pdf_

Jeff Shute Radek Vingralek Bart Samwel Ben Handy Chad Whipkey Eric Rollins Mircea Oancea Kyle Littlefield David Menestrina Stephan Ellner John Cieslewicz Ian Rae\* Traian Stancescu Himani Apte

Google, Inc. \*University of Wisconsin-Madison

## ABSTRACT

![Equation 1](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-01.png)

## 1. INTRODUCTION

![Equation 2](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-02.png)

![Equation 3](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-03.png)

![Equation 4](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-04.png)

## 2. BASIC ARCHITECTURE

![Figure 1](assets/f1-a-distributed-sql-database-that-scales-936e1054/figure-01.png)

### 2.1 Spanner

![Equation 5](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-05.png)

![Equation 6](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-06.png)

## 3. DATA MODEL

### 3.1 Hierarchical Schema

![Equation 7](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-07.png)

(CustomerId, CampaignId) CampaignId, AdGroupId)

### 3.2 Protocol Buffers

![Figure 2](assets/f1-a-distributed-sql-database-that-scales-936e1054/figure-02.png)

*Figure 2: The logical and physical properties of data storage in a traditional normalized relational schema compared with a clustered hierarchical schema used in an F1 database.*

![Equation 8](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-08.png)

### 3.3 Indexing

## 4. SCHEMA CHANGES

![Equation 9](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-09.png)

(CustomerId, Keyword)

![Equation 10](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-10.png)

![Equation 11](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-11.png)

## 5. TRANSACTIONS

![Equation 12](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-12.png)

![Equation 13](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-13.png)

## 6. CHANGE HISTORY

![Equation 14](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-14.png)

### 5.1 Flexible Locking Granularity

![Equation 15](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-15.png)

## 7. CLIENT DESIGN

### 7.1 Simplified ORM

### 7.2 NoSQL Interface

### 7.3 SQL Interface

![Equation 16](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-16.png)

## 8. QUERY PROCESSING

![Figure 3](assets/f1-a-distributed-sql-database-that-scales-936e1054/figure-03.png)

SELECT agcr.CampaignId, click.Region, cr.Language, SUM(click.Clicks) FROM AdClick click JOIN AdGroupCreative agcr USING (AdGroupId, CreativeId) JOIN Creative cr WHERE click.Date = '2013-03-23' USING (CustomerId, CreativeId) GROUP BY agcr.CampaignId, click.Region, cr.Language

![Equation 17](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-17.png)

### 8.3 Remote Data

![Equation 18](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-18.png)

### 8.1 Central and Distributed Queries

### 8.2 Distributed Query Example

![Equation 19](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-19.png)

### 8.4 Distributed Execution Overview

### 8.5 Hierarchical Table Joins

Customer Campaign

SELECT \* FROM Customer JOIN Campaign USING (CustomerId)

Customer(3) Campaign(3,5) Campaign(3,6) Customer(4) Campaign(4,2) Campaign(4,4)

![Equation 20](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-20.png)

RootTable ChildTable1 ChildTable2

RootTable ChildTable1 ChildTable2

### 8.6 Partitioned Consumers

feature

SELECT c.CustomerId, f.feature FROM Customer AS c WHERE f.status = 'STATUS\_ENABLED' PROTO JOIN c.Whitelist.feature AS f

![Equation 21](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-21.png)

### 8.7 Queries with Protocol Buffers

SELECT c.CustomerId, c.Info WHERE c.Info.country\_code = '`US`' FROM Customer AS c

c.Info.country code

Whitelist.feature Whitelist.feature `EXISTS`

SELECT c.CustomerId, c.Info, (SELECT COUNT(\*) FROM c.Whitelist.feature) nf FROM Customer AS c WHERE f.status != '`ENABLED`') WHERE EXISTS (SELECT \* FROM c.Whitelist.feature f

## 9. DEPLOYMENT

![Equation 22](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-22.png)

## 10. LATENCY AND THROUGHPUT

## 11. RELATED WORK

![Equation 23](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-23.png)

## 12. CONCLUSION

![Equation 24](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-24.png)

## 13. ACKNOWLEDGEMENTS

//developers.google.com/protocol-buffers/

![Equation 25](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-25.png)

![Equation 26](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-26.png)

## 14. REFERENCES

`http://hbase.apache.org/`

![Equation 27](assets/f1-a-distributed-sql-database-that-scales-936e1054/eq-27.png)
