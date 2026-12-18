---
title: "Automating Large-Scale Data Quality Verification"
source: "Data Warehousing & Data Engineering Papers"
source_id: "data-warehousing-engineering-papers"
category: "paper"
url: "http://www.vldb.org/pvldb/vol11/p1781-schelter.pdf"
author: ""
published: "2018"
fetched_at: "2026-12-17T05:13:39+00:00"
tags: []
---

# Automating Large-Scale Data Quality Verification

_Original: http://www.vldb.org/pvldb/vol11/p1781-schelter.pdf_

Sebastian Schelter, Dustin Lange, Philipp Schmidt, Meltem Celikel, Felix Biessmann Amazon Research {sseb,langed,phschmid,celikelm,biessmann}@amazon.com

∗ Andreas Grafberger

University of Augsburg andreas.grafberger@student.uni-augsburg.de

## ABSTRACT

![Equation 1](assets/automating-large-scale-data-quality-verification-a50a8545/eq-01.png)

## 1. INTRODUCTION

![Equation 2](assets/automating-large-scale-data-quality-verification-a50a8545/eq-02.png)

## 2. DATA QUALITY DIMENSIONS

## 3. APPROACH

**3.1** **‘Unit Tests’ for Data**

*Table 1: Constraints available for composing user-deﬁned data quality checks.*

![Equation 3](assets/automating-large-scale-data-quality-verification-a50a8545/eq-03.png)

![Equation 4](assets/automating-large-scale-data-quality-verification-a50a8545/eq-04.png)

isComplete hasCompleteness

![Equation 5](assets/automating-large-scale-data-quality-verification-a50a8545/eq-05.png)

isUnique hasUniqueness hasDistinctness isInRange hasConsistentType isNonNegative isLessThan satisfies satisfiesIf hasPredictability

![Equation 6](assets/automating-large-scale-data-quality-verification-a50a8545/eq-06.png)

hasSize hasTypeConsistency hasCountDistinct hasApproxCountDistinct hasMin hasMax hasMean hasStandardDeviation hasApproxQuantile hasEntropy hasMutualInformation hasHistogramValues hasCorrelation

![Equation 7](assets/automating-large-scale-data-quality-verification-a50a8545/eq-07.png)

hasNoAnomalies

![Equation 8](assets/automating-large-scale-data-quality-verification-a50a8545/eq-08.png)

val numTitles = callRestService (...)

val maxExpectedPhoneRatio = computeRatio (...)

var checks = Array ()

checks += Check(Level.Error)

. isComplete("customerId", "title",

" impressionStart ", " impressionEnd ",

" deviceType", "priority")

.isUnique(" customerId", " countryResidence ",

" deviceType", "title")

. hasCountDistinct ("title", \_ \<= numTitles)

. hasHistogramValues ("deviceType",

\_.ratio("phone") \<= maxExpectedPhoneRatio )

checks += Check(Level.Error)

. isNonNegative ("count")

. isLessThan(" impressionStart ", " impressionEnd ")

.isInRange("priority", ("hi", "lo"))

checks += Check(Level.Warning , on="delta")

. hasNoAnomalies (Size , OnlineNormal (stdDevs =3))

checks += Check(Level.Error , on="delta")

. hasNoAnomalies (Size , OnlineNormal (stdDevs =4))

checks += Check(Level.Warning)

. hasPredictability (" countryResidence ",

("zipCode", " cityResidence "), precision =0.99)

Verification .run(data , checks)

quire the columns customerId, title, impressionStart,

![Equation 9](assets/automating-large-scale-data-quality-verification-a50a8545/eq-09.png)

Completeness

Size Compliance Uniqueness Distinctness ValueRange DataType Predictability

Minimum Maximum Mean StandardDeviation CountDistinct ApproxCountDistinct ApproxQuantile Correlation Entropy Histogram MutualInformation

impressionEnd deviceType priority customerId countryResidence deviceType title zipCode cityResidence

Minimum Maximum Mean StandardDeviation Histogram Entropy

Correlation MutualInformation

![Equation 10](assets/automating-large-scale-data-quality-verification-a50a8545/eq-10.png)

ApproxCountDistinct

![Equation 11](assets/automating-large-scale-data-quality-verification-a50a8545/eq-11.png)

![Equation 12](assets/automating-large-scale-data-quality-verification-a50a8545/eq-12.png)

... Success(" isComplete(title)", Completeness ("title") == 1.0)) , Success(" isNonNegative (count)", Compliance ("count \>= 0") == 1.0)) , Failure("isUnique(customerId , countryResidence ,

deviceType , title)", Uniqueness (" customerId", " countryResidence ", " deviceType", "title") == 1.0, 0.9967) , Failure("isInRange(priority , (‘hi ’, ‘lo ’))", Compliance ("priority IN (‘hi ’, ‘lo ’)") == 1.0, 0.833) , ...

isComplete(title) Completeness(title) isNonNegative(count) Compliance( "count \>= 0") == 1.0

### 3.2 Incremental Computation of Metrics for

## Growing Datasets

![Figure 1](assets/automating-large-scale-data-quality-verification-a50a8545/figure-01.png)

![Equation 13](assets/automating-large-scale-data-quality-verification-a50a8545/eq-13.png)

N + ∆N

![Equation 14](assets/automating-large-scale-data-quality-verification-a50a8545/eq-14.png)

![Equation 15](assets/automating-large-scale-data-quality-verification-a50a8545/eq-15.png)

MutualInformation

hasCompleteness hasConsistentType

![Equation 16](assets/automating-large-scale-data-quality-verification-a50a8545/eq-16.png)

ApproxCountDistinct

### 3.3 Constraint Suggestion

![Equation 17](assets/automating-large-scale-data-quality-verification-a50a8545/eq-17.png)

### 3.4 Anomaly Detection

![Figure 2](assets/automating-large-scale-data-quality-verification-a50a8545/figure-02.png)

Analyzers AnalysisRunner Completeness Compliance

![Equation 18](assets/automating-large-scale-data-quality-verification-a50a8545/eq-18.png)

## 4. IMPLEMENTATION

Checks Constraints

### 4.1 Incremental Computation

![Equation 19](assets/automating-large-scale-data-quality-verification-a50a8545/eq-19.png)

StateProvider initialState produces an initial empty state, apply proapplyOrUpdateFromPersistedState

![Figure 3](assets/automating-large-scale-data-quality-verification-a50a8545/figure-03.png)

![Equation 20](assets/automating-large-scale-data-quality-verification-a50a8545/eq-20.png)

trait IncrementalAnalyzer \[M, S\] 1

extends Analyzer\[M\] {

![Equation 21](assets/automating-large-scale-data-quality-verification-a50a8545/eq-21.png)

def initialState ( initialData : DataFrame ): S

def update(

state: S,

delta: DataFrame ): (S, M, M)

def updateFromPersistedState (

stateProvider : Option\[ StateProvider \],

![Equation 22](assets/automating-large-scale-data-quality-verification-a50a8545/eq-22.png)

nextStateProvider : StateProvider ,

delta: DataFrame ): (M, M)

}

trait StateProvider {

def persistState \[S\](

state: S,

analyzer: IncrementalAnalyzer \[M, S\]) 20

def loadState\[S\](

### 4.2 Efficiently Suggesting Constraints

![Equation 23](assets/automating-large-scale-data-quality-verification-a50a8545/eq-23.png)

analyzer: IncrementalAnalyzer \[M, S\]): S

}

applyOrUpdateFromPersistedState delta.select(columns) .groupBy(columns).count()

(table name, column name, type,

![Figure 4](assets/automating-large-scale-data-quality-verification-a50a8545/figure-04.png)

### 5.1 Batch Computation

![Equation 24](assets/automating-large-scale-data-quality-verification-a50a8545/eq-24.png)

![Equation 25](assets/automating-large-scale-data-quality-verification-a50a8545/eq-25.png)

SGDClassifier HashingVectorizer

![Equation 26](assets/automating-large-scale-data-quality-verification-a50a8545/eq-26.png)

## 5. EXPERIMENTAL EVALUATION

brand material product id

name description size bulletpoints name bulletpoints description

Check(Level.Warning) . hasPredictability ("brand", ("name",

![Equation 27](assets/automating-large-scale-data-quality-verification-a50a8545/eq-27.png)

`https://www.kaggle.com/reddit/reddit-comments-may-2015`

" bulletpoints ", " description ", " manufacturer "), f1 =0.97)

![Figure 6](assets/automating-large-scale-data-quality-verification-a50a8545/figure-06.png)

![Figure 5](assets/automating-large-scale-data-quality-verification-a50a8545/figure-05.png)

![Figure 7](assets/automating-large-scale-data-quality-verification-a50a8545/figure-07.png)

![Figure 8](assets/automating-large-scale-data-quality-verification-a50a8545/figure-08.png)

![Equation 28](assets/automating-large-scale-data-quality-verification-a50a8545/eq-28.png)

material

on product id, material, color, brand.

brand

product id

![Equation 29](assets/automating-large-scale-data-quality-verification-a50a8545/eq-29.png)

### 5.2 Benefits of Incremental Computation

### 5.3 Constraint Suggestion

hasCompleteness \>= 0.28

*Table 3: Constraint suggestion and type prediction for the reddit comments and twitter users dataset. Constraints are suggested based on a 10% sample of the data, and their coverage is computed on the remaining 90% of the data. We leverage a machine learning model trained on column names to decide upon potential unique constraints.*

![Equation 30](assets/automating-large-scale-data-quality-verification-a50a8545/eq-30.png)

![Equation 31](assets/automating-large-scale-data-quality-verification-a50a8545/eq-31.png)

isComplete isUnique isComplete hasConsistentType(integral) isNonNegative isComplete isComplete isComplete hasConsistentType(integral) isComplete hasConsistentType(integral) isNonNegative isComplete hasConsistentType(integral) isComplete isNonNegative isComplete hasConsistentType(integral) isNonNegative isInRange(0, 1) isComplete

![Equation 32](assets/automating-large-scale-data-quality-verification-a50a8545/eq-32.png)

isComplete hasConsistentType(integral) isNonNegative isUnique isComplete isUnique isComplete isInRange(’en’, ’pt’, ...) hasCompleteness \>= 0.28 isComplete hasConsistentType(integral) isNonNegative isComplete hasConsistentType(integral) isNonNegative isUnique isComplete hasConsistentType(boolean) isComplete hasConsistentType(boolean)

![Equation 33](assets/automating-large-scale-data-quality-verification-a50a8545/eq-33.png)

### 5.4 Anomaly Detection

Mean(controversiality)

Check(Level.Warning , groupBy="subreddit") . hasNoAnomalies (" controversiality ", Mean , OnlineNormal ( upperDeviationFactor =3))

## 6. LEARNINGS

![Figure 9](assets/automating-large-scale-data-quality-verification-a50a8545/figure-09.png)

![Equation 34](assets/automating-large-scale-data-quality-verification-a50a8545/eq-34.png)

Mean(controversiality)

## 7. RELATED WORK

## 8. CONCLUSION

## 9. REFERENCES

![Equation 35](assets/automating-large-scale-data-quality-verification-a50a8545/eq-35.png)

![Equation 36](assets/automating-large-scale-data-quality-verification-a50a8545/eq-36.png)

![Equation 37](assets/automating-large-scale-data-quality-verification-a50a8545/eq-37.png)

![Equation 38](assets/automating-large-scale-data-quality-verification-a50a8545/eq-38.png)

![Equation 39](assets/automating-large-scale-data-quality-verification-a50a8545/eq-39.png)
