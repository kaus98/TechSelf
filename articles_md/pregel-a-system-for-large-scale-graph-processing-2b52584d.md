---
title: "Pregel: A System for Large-Scale Graph Processing"
source: "Data Engineering Research Papers"
source_id: "data-engineering-papers"
category: "paper"
url: "https://kowshik.github.io/JPregel/pregel_paper.pdf"
author: ""
published: "2010"
fetched_at: "2026-12-15T09:12:33+00:00"
tags: []
---

# Pregel: A System for Large-Scale Graph Processing

_Original: https://kowshik.github.io/JPregel/pregel_paper.pdf_

Grzegorz Malewicz, Matthew H. Austern, Aart J. C. Bik, James C. Dehnert, Ilan Horn, Naty Leiser, and Grzegorz Czajkowski Google, Inc. {malewicz,austern,ajcbik,dehnert,ilan,naty,gczaj}@google.com

## ABSTRACT

![Equation 1](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-01.png)

## Categories and Subject Descriptors

![Equation 2](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-02.png)

![Equation 3](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-03.png)

## General Terms

## Keywords

## 1. INTRODUCTION

![Equation 4](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-04.png)

![Equation 5](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-05.png)

![Figure 1](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/figure-01.png)

![Equation 6](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-06.png)

## 2. MODEL OF COMPUTATION

![Figure 2](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/figure-02.png)

![Figure 3](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/figure-03.png)

![Equation 7](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-07.png)

![Equation 8](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-08.png)

## 3. THE C++ API

### 3.1 Message Passing

Vertex class.

### 3.2 Combiners

Combiner Combine()

### 3.3 Aggregators

![Equation 9](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-09.png)

![Equation 10](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-10.png)

### 3.4 Topology Mutations

### 3.5 Input and output

## 4. IMPLEMENTATION

### 4.1 Basic architecture

![Equation 11](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-11.png)

### 4.2 Fault tolerance

### 4.3 Worker implementation

### 4.4 Master implementation 4.5 Aggregators

![Equation 12](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-12.png)

![Equation 13](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-13.png)

**5.** **APPLICATIONS** NumVertices()

![Figure 4](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/figure-04.png)

![Figure 5](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/figure-05.png)

![Equation 14](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-14.png)

### 5.1 PageRank

![Figure 5](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/figure-06.png)

![Equation 15](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-15.png)

![Figure 6](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/figure-07.png)

### 5.3 Bipartite Matching

### 5.4 Semi-Clustering

![Equation 16](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-16.png)

![Equation 17](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-17.png)

![Figure 8](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/figure-09.png)

![Equation 18](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-18.png)

![Equation 19](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-19.png)

## 6. EXPERIMENTS

![Figure 7](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/figure-08.png)

![Figure 9](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/figure-10.png)

![Equation 20](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-20.png)

![Equation 21](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-21.png)

## 7. RELATED WORK

## 8. CONCLUSIONS AND FUTURE WORK

![Equation 22](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-22.png)

## 9. ACKNOWLEDGMENTS

## 10. REFERENCES

![Equation 23](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-23.png)

![Equation 24](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-24.png)

![Equation 25](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-25.png)

![Equation 26](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-26.png)

![Equation 27](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-27.png)

![Equation 28](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-28.png)

![Equation 29](assets/pregel-a-system-for-large-scale-graph-processing-2b52584d/eq-29.png)

`http://code.google.com/p/protobuf/`
