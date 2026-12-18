---
title: "Efficiently Compiling Efficient Query Plans for Modern Hardware"
source: "Data Warehousing & Data Engineering Papers"
source_id: "data-warehousing-engineering-papers"
category: "paper"
url: "https://www.vldb.org/pvldb/vol4/p539-neumann.pdf"
author: ""
published: "2011"
fetched_at: "2026-12-17T05:13:20+00:00"
tags: []
---

# Efficiently Compiling Efficient Query Plans for Modern Hardware

_Original: https://www.vldb.org/pvldb/vol4/p539-neumann.pdf_

Thomas Neumann Technische Universit ̈at M ̈unchen Munich, Germany neumann@in.tum.de

## ABSTRACT

![Equation 1](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-01.png)

## 1. INTRODUCTION

![Equation 2](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-02.png)

## 2. RELATED WORK

## 3. THE QUERY COMPILER 3.1 Query Processing Architecture

![Figure 3](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/figure-02.png)

![Figure 2](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/figure-01.png)

![Equation 3](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-03.png)

*Figure 4: Compiled query for Figure 3*

![Equation 4](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-04.png)

### 3.2 Compiling Algebraic Expressions

![Figure 5](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/figure-03.png)

![Figure 6](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/figure-04.png)

![Equation 5](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-05.png)

![Equation 6](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-06.png)

## 4. CODE GENERATION 4.1 Generating Machine Code

![Equation 7](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-07.png)

### 4.2 Complex Operators

### 4.3 Performance Tuning

Entry\* iter=hashTable\[hash\]; while (iter) { ... // inspect the entry iter=iter-\>next; }

![Equation 8](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-08.png)

![Equation 9](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-09.png)

![Equation 10](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-10.png)

Entry\* iter=hashTable\[hash\]; if (iter) do { ... // inspect the entry iter=iter-\>next; } while (iter);

## 5. ADVANCEDPARALLELIZATIONTECH-

## NIQUES

![Table 1](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/table-01.png)

*Table 1: OLTP Performance of Diﬀerent Engines*

![Table 2](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/table-02.png)

![Equation 11](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-11.png)

## 6. EVALUATION

### 6.1 Systems Comparison

### 6.2 Code Quality

![Table 3](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/table-03.png)

![Equation 12](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-12.png)

*Table 3: Branching and Cache Locality*

## 8. REFERENCES

![Equation 13](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-13.png)

## 7. CONCLUSION

![Equation 14](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-14.png)

## APPENDIX

![Equation 15](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-15.png)

## A. OPERATOR TRANSLATION

*Scan*

*Projection*

![Equation 16](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-16.png)

*Map*

![Equation 17](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-17.png)

*Hash Join*

![Equation 18](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-18.png)

*Selection*

![Equation 19](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-19.png)

![Equation 20](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-20.png)

![Equation 21](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-21.png)

![Equation 22](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-22.png)

## Example

select d\_tax from warehouse, district where w\_id=d\_w\_id and w\_zip=’137411111’

![Equation 23](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-23.png)

![Equation 24](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-24.png)

![Equation 25](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-25.png)

![Equation 26](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-26.png)

![Figure 8](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/figure-05.png)

![Equation 27](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-27.png)

## B. MICROBENCHMARKS

select count(\*) from orderline where ol\_o\_id\>0 and ol\_d\_id\>0 and ol\_w\_id\>0

![Figure 9](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/figure-06.png)

![Equation 28](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-28.png)

## D. QUERIES

![Equation 29](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-29.png)

![Equation 30](assets/efficiently-compiling-efficient-query-plans-for-modern-hardware-d98aceac/eq-30.png)

select sum(ol\_o\_id\*ol\_d\_id\*ol\_w\_id) from orderline

## C. OPTIMIZATION SETTINGS

-O3 -fgcse-las -funsafe-loop-optimizations -funroll-loops -fweb llvm::createInstructionCombiningPass() llvm::createReassociatePass() llvm::createGVNPass() llvm::createCFGSimplificationPass() llvm::createAggressiveDCEPass() llvm::createCFGSimplificationPass()
