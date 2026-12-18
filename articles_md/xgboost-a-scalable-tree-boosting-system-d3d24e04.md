---
title: "XGBoost: A Scalable Tree Boosting System"
source: "Data Science Research Papers"
source_id: "data-science-papers"
category: "paper"
url: "https://arxiv.org/pdf/1603.02754"
author: ""
published: "2016"
fetched_at: "2026-12-15T09:11:34+00:00"
tags: []
---

# XGBoost: A Scalable Tree Boosting System

_Original: https://arxiv.org/pdf/1603.02754_

Tianqi Chen University of Washington tqchen@cs.washington.edu

## ABSTRACT

Carlos Guestrin University of Washington guestrin@cs.washington.edu

![Equation 1](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-01.png)

## Keywords

## 1. INTRODUCTION

DOI:

![Equation 2](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-02.png)

![Equation 3](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-03.png)

![Equation 4](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-04.png)

![Equation 5](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-05.png)

![Equation 6](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-06.png)

## 2. TREE BOOSTING IN A NUTSHELL

### 2.2 Gradient Tree Boosting

![Equation 7](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-07.png)

![Equation 8](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-08.png)

### 2.1 Regularized Learning Objective

Algorithm 1: Exact Greedy Algorithm for Split Finding

![Equation 9](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-09.png)

![Equation 10](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-10.png)

![Equation 11](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-11.png)

and calculate the corresponding optimal value by

![Equation 12](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-12.png)

### 2.3 Shrinkage and Column Subsampling

## 3. SPLIT FINDING ALGORITHMS

### 3.1 Basic Exact Greedy Algorithm

### 3.2 Approximate Algorithm

![Figure 3](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/figure-01.png)

![Equation 13](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-13.png)

![Equation 14](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-14.png)

### 3.3 Weighted Quantile Sketch

### 3.4 Sparsity-aware Split Finding

![Figure 5](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/figure-02.png)

![Equation 15](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-15.png)

## 4. SYSTEM DESIGN

### 4.1 Column Block for Parallel Learning

![Figure 7](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/figure-03.png)

![Figure 8](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/figure-04.png)

![Equation 16](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-16.png)

![Equation 17](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-17.png)

### 4.2 Cache-aware Access

![Figure 9](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/figure-05.png)

![Equation 18](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-18.png)

![Equation 19](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-19.png)

### 4.3 Blocks for Out-of-core Computation

## 5. RELATED WORKS

## 6. END TO END EVALUATIONS

### 6.1 System Implementation

### 6.2 Dataset and Setup

![Equation 20](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-20.png)

![Figure 10](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/figure-06.png)

![Equation 21](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-21.png)

![Table 4](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/table-01.png)

### 6.3 Classification

### 6.4 Learning to Rank

![Figure 11](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/figure-07.png)

![Equation 22](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-22.png)

![Figure 12](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/figure-08.png)

![Equation 23](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-23.png)

### 6.5 Out-of-core Experiment

### 6.6 Distributed Experiment

![Equation 24](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-24.png)

![Figure 13](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/figure-09.png)

## 7. CONCLUSION

## Acknowledgments

## 8. REFERENCES

## APPENDIX

## A. WEIGHTED QUANTILE SKETCH

![Equation 25](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-25.png)

![Equation 26](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-26.png)

![Equation 27](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-27.png)

**A.1** **Formalization and Deﬁnitions**

![Equation 28](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-28.png)

![Equation 29](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-29.png)

![Equation 30](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-30.png)

![Equation 31](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-31.png)

![Equation 32](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-32.png)

![Equation 33](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-33.png)

**A.2** **Construction of Initial Summary**

**A.3** **Merge Operation**

**A.4** **Prune Operation**

![Equation 34](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-34.png)

![Equation 35](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-35.png)

![Equation 36](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-36.png)

![Equation 37](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-37.png)

![Equation 38](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-38.png)

![Equation 39](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-39.png)

![Equation 40](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-40.png)

![Equation 41](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-41.png)

![Equation 42](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-42.png)

![Equation 43](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-43.png)

![Equation 44](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-44.png)

![Equation 45](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-45.png)

![Equation 46](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-46.png)

![Equation 47](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-47.png)

Combining these inequalities gives

![Equation 48](assets/xgboost-a-scalable-tree-boosting-system-d3d24e04/eq-48.png)
