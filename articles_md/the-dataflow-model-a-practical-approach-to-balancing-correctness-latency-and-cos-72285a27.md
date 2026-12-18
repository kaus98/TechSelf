---
title: "The Dataflow Model: A Practical Approach to Balancing Correctness, Latency, and Cost"
source: "Data Engineering Research Papers"
source_id: "data-engineering-papers"
category: "paper"
url: "https://research.google.com/pubs/archive/43864.pdf"
author: ""
published: "2015"
fetched_at: "2026-12-15T09:12:02+00:00"
tags: []
---

# The Dataflow Model: A Practical Approach to Balancing Correctness, Latency, and Cost

_Original: https://research.google.com/pubs/archive/43864.pdf_

Tyler Akidau, Robert Bradshaw, Craig Chambers, Slava Chernyak, Rafael J. Fern ́andez-Moctezuma, Reuven Lax, Sam McVeety, Daniel Mills, Frances Perry, Eric Schmidt, Sam Whittle Google

{takidau, robertwb, chambers, chernyak, rfernand, relax, sgmc, millsd, fjp, cloude, samuelw}@google.com

## ABSTRACT

## 1. INTRODUCTION

![Equation 1](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-01.png)

![Equation 2](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-02.png)

![Equation 3](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-03.png)

![Figure 1](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/figure-01.png)

![Equation 4](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-04.png)

![Equation 5](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-05.png)

### 1.1 Unbounded/Bounded vs Streaming/Batch

### 1.2 Windowing

### 1.3 Time Domains

![Figure 2](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/figure-02.png)

![Equation 6](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-06.png)

(fix, 1), (fit, 2)

![Equation 7](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-07.png)

(f, 1), (fi, 1), (fix, 1), (f, 2), (fi, 2), (fit, 2)

- GroupByKey for key-grouping (key, value) pairs.

(f, 1), (fi, 1), (fix, 1), (f, 2), (fi, 2), (fit, 2)

![Equation 8](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-08.png)

![Equation 9](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-09.png)

## 2. DATAFLOW MODEL

### 2.2 Windowing

Set\<Window\> AssignWindows(T datum)

![Equation 10](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-10.png)

![Equation 11](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-11.png)

### 2.1 Core Primitives

Set\<Window\> MergeWindows(Set\<Window\> windows)

![Figure 3](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/figure-03.png)

*Figure 3: Window Assignment*

#### 2.2.1 Window Assignment

![Equation 14](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-14.png)

composite transformation (e.g. Sum.integersPerKey()).

#### 2.2.2 Window Merging

![Equation 15](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-15.png)

![Equation 12](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-12.png)

![Equation 13](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-13.png)

(k1, v1, 13:02, \[13:02, 13:32)),

![Figure 4](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/figure-04.png)

![Equation 16](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-16.png)

![Equation 17](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-17.png)

#### 2.2.3 API

![Equation 18](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-18.png)

![Equation 19](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-19.png)

PCollection\<KV\<String, Integer\>\> input = IO.read(...); PCollection\<KV\<String, Integer\>\> output = input

.apply(Sum.integersPerKey());

![Equation 20](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-20.png)

PCollection\<KV\<String, Integer\>\> input = IO.read(...); PCollection\<KV\<String, Integer\>\> output = input

.apply(Window.into(Sessions.withGapDuration(

Duration.standardMinutes(30)))) .apply(Sum.integersPerKey());

### 2.3 Triggers & Incremental Processing

![Equation 21](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-21.png)

![Equation 22](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-22.png)

![Equation 23](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-23.png)

![Equation 24](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-24.png)

### 2.4 Examples

PCollection\<KV\<String, Integer\>\> output = input

.apply(Sum.integersPerKey());

![Figure 5](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/figure-05.png)

![Equation 25](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-25.png)

![Figure 6](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/figure-06.png)

![Equation 26](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-26.png)

![Figure 7](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/figure-07.png)

![Figure 9](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/figure-09.png)

![Equation 27](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-27.png)

![Figure 8](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/figure-08.png)

PCollection\<KV\<String, Integer\>\> output = input

.apply(Window.into(FixedWindows.of(2, MINUTES)

.accumulating()) .apply(Sum.integersPerKey());

![Equation 28](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-28.png)

PCollection\<KV\<String, Integer\>\> output = input

.apply(Window.into(FixedWindows.of(2, MINUTES))

.trigger(Repeat(AtWatermark()))) .accumulating()) .apply(Sum.integersPerKey());

![Equation 29](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-29.png)

![Equation 30](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-30.png)

![Figure 10](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/figure-10.png)

![Figure 12](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/figure-12.png)

*Figure 12: FixedWindows, Streaming*

![Equation 31](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-31.png)

![Figure 11](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/figure-11.png)

*Figure 11: FixedWindows, Micro-Batch*

![Figure 13](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/figure-13.png)

![Equation 32](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-32.png)

### 3.2 Design Principles

![Equation 33](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-33.png)

![Figure 14](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/figure-14.png)

*Figure 14: Sessions, Retracting*

![Equation 34](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-34.png)

![Equation 35](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-35.png)

- Encourage clarity of implementation.

![Equation 36](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-36.png)

![Equation 37](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-37.png)

### 3.3 Motivating Experiences

![Equation 38](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-38.png)

#### 3.3.1 Large Scale Backfills & The Lambda

*Architecture: Uniﬁed Model*

![Equation 39](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-39.png)

## 3. IMPLEMENTATION & DESIGN

### 3.1 Implementation

#### 3.3.2 Unaligned Windows: Sessions

![Equation 40](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-40.png)

#### 3.3.3 Billing: Triggers, Accumulation, & Retraction

#### 3.3.6 Anomaly Detection:

*Data-Driven & Composite Triggers*

![Equation 41](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-41.png)

#### 3.3.4 Statistics Calculation: Watermark Triggers

![Equation 42](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-42.png)

#### 3.3.5 Recommendations: Processing Time Triggers

## 4. CONCLUSIONS

![Equation 43](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-43.png)

## 5. ACKNOWLEDGMENTS

![Equation 44](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-44.png)

## 6. REFERENCES

`http://hadoop.apache.org` `http://storm.apache.org` \[6\] Apache. Apache Flink. `http://flink.apache.org/` `http://samza.apache.org` `http://tigon.io/`

`http://www.espertech.com/esper/` `https://github.com/` `GoogleCloudPlatform/DataflowJavaSDK` `https://cloud.google.com/dataflow/` `http://nathanmarz.com/blog/` how-to-beat-the-cap-theorem.html, 2011. `http://sqlstream.com/`

![Equation 45](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-45.png)

![Equation 46](assets/the-dataflow-model-a-practical-approach-to-balancing-correctness-latency-and-cos-72285a27/eq-46.png)
