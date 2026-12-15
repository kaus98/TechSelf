---
title: "Smooth Cruiser at Lyft: Built for Safety and Transparency"
source: "Lyft Engineering"
source_id: "lyft-engineering"
category: "company"
url: "https://eng.lyft.com/smooth-cruiser-at-lyft-built-for-safety-and-transparency-b6a461e16f2a?source=rss----25cd379abb8---4"
author: "Lyft Eng Blog Admin"
published: "2026-11-17"
fetched_at: "2026-12-15T05:13:19+00:00"
tags: []
---

# Smooth Cruiser at Lyft: Built for Safety and Transparency

_Original: https://eng.lyft.com/smooth-cruiser-at-lyft-built-for-safety-and-transparency-b6a461e16f2a?source=rss----25cd379abb8---4_

[Safety](https://medium.com/tag/safety?source=post_page---header_tags--b6a461e16f2a------------------------------------------)

[Telematics](https://medium.com/tag/telematics?source=post_page---header_tags--b6a461e16f2a------------------------------------------)

[Mapping](https://medium.com/tag/mapping?source=post_page---header_tags--b6a461e16f2a------------------------------------------)

[Risk](https://medium.com/tag/risk?source=post_page---header_tags--b6a461e16f2a------------------------------------------)

[Data](https://medium.com/tag/data?source=post_page---header_tags--b6a461e16f2a------------------------------------------)

[Lyft Eng Blog Admin](https://medium.com/@LyftEngBlogAdmin?source=post_page---byline--b6a461e16f2a------------------------------------------)

8 min read

·

Nov 17, 2026

--

Press enter or click to view image in full size

At Lyft, we want to ensure everyone on the Lyft platform is supported by smart, fair tools to improve their experience. This is the guiding principle behind Smooth Cruiser, our feature that provides Drivers with insights into their driving behavior. For a tool like this to truly help Drivers make informed decisions for themselves, it must excel in two areas: real-world scoring and increased transparency into how that score is determined.

Safety scoring often relies on fixed thresholds — a single cutoff applied to every Driver, on every road, in every market. This method fails to account for the dynamic reality of driving. A harsh brake on a quiet local road is fundamentally different from a sudden stop in city traffic. Drivers need a system that recognizes these nuances.

Smooth Cruiser recognizes these nuances and is built on two principles: a) score that reflects real world conditions, and b) transparency.

In Part 1, we break down how the scoring works — how every signal is measured relative to local conditions, how Drivers are benchmarked against peers in structurally similar markets, and how a rolling window captures typical behavior rather than isolated moments.

In Part 2, we walk through how we brought that methodology to the surface — giving Drivers direct visibility into the data behind their score, ride by ride, so they can understand it, act on it, and provide top-notch service to Riders.

To understand how we built it, start with the foundation: how we measure for real world conditions.

## **PART 1: BUILT FOR REAL WORLD CONDITIONS**

### Every Signal Is Relative

In Smooth Cruiser, context can be boiled down to two simple aspects: the specific stretch of road a Driver is on, and the time the road was driven on. Each behavior is measured against what is typical for that road, at that time of day, day of week, and time of year. This means that a driving event on an icy winter road at night is compared to other winter driving on that road, not to a clear summer afternoon. Time of year adjustments capture seasonal traffic patterns as well, accounting for the ebbs and flows of traffic due to the local school year cycle, holidays, and seasonal activities.

The Smooth Cruiser score includes four signals, each measured within context:

- Smooth Braking is compared to the typical braking behavior on the same stretch of road under similar conditions. A firm stop where Drivers commonly brake hard does not affect the score as much as the same stop where they do not.
- Smooth Steering is compared to the usual rate of steering events for that road. Lateral movement expected on a winding road is not treated as it would be on a straight road.
- Vehicle Speed is measured against the average traffic flow speed driven on a road, with a cutoff applied based on the specific road type. Speeds recorded on busy highways are considered differently than on calm residential roads.
- Mounted Phone use is weighed relative to comparable trips, so a brief interaction on a long highway trip is not weighed like continuous handling on a short city ride.

Smooth Cruiser only analyzes data concerning the above signals when a passenger is in the car. In each case, the score reflects how far a Driver’s behavior deviates from the local norm, making the scores relative to reasonable expectation instead of a comparison against a rigid, universal cutoff.

### Regional, Not National

A Driver’s score reflects a comparison to other Lyft Drivers in their region and similar markets, not to a national average. The conditions Drivers contend with, including traffic, weather, cyclists, and pedestrians, vary widely between markets, and a national comparison would inevitably measure Drivers partly against conditions that they never drive in.

Markets are grouped by their event-rate characteristics using k-means clustering, and each Driver is ranked within their group. A Driver in Chicago is compared to local Drivers and those operating in markets similar to Chicago. Because the comparison stays within a structurally similar group, the same score holds the same meaning in any city: where a Driver falls relative to the peers who drive on the same kinds of roads. A Driver in a dense, high-traffic market is not systemically ranked lower for that reason, because every Driver in their group faces similar conditions.

Press enter or click to view image in full size

### A Window, Not a Moment

A Driver’s score is never based on a single trip. First, a driver must complete 20 rides within 12 months to get a score. Then, It is computed using a rolling window of their last 100 rides in the last 12-month so that it captures driving across varying conditions and is able to reflect a Driver’s typical behavior.

The choice of window length represents an unavoidable tradeoff. Using too short of a window results in a score that overreacts to single events and swings sharply between rides. Too long of a window produces a stable score but one that is too slow to respond to changes in driving behavior, limiting Drivers’ sense of control and ability to improve.

The Smooth Cruiser score is stable but responsive, allowing Drivers to see improvements in their driving habits reflected in their score, without a single harsh event erasing all progress.

### What It Takes To Arrive At a Smooth Cruiser Score

At first glance, a Smooth Cruiser score may look like a simple number. Behind it, however, there’s an entire data platform working to transform raw phone sensor data into meaningful insights about driving behavior. The journey begins with telemetry data collected from mobile devices during trips. With phones generating streams of location, motion, and sensor data every second, rush hours can produce roughly 135 GB of raw telemetry per hour. This is equivalent to approximately 2–3GB per minute, driven by hundreds of thousands of small reports from Drivers on trips. That volume is where the platform’s power shows. It turns hundreds of thousands of raw sensor reports into consistent, standardized signals — the same meaning for every Driver, every device, every road.

To make this distillation possible, we first trained machine learning models to detect harsh driving events from raw telemetry data. Then, after detection is finished, an ETL pipeline, which we call the Smooth Cruiser pipeline, enriches each ride with expected risk from location-based maps of driving behavior, compares each Driver against those expectations over recent trips, and calibrates a score within similar regional clusters. Managed by an Apache Airflow DAG, the pipeline parallelizes computation across multiple tasks to process telematics data reliably and at high volume. The result is a daily workflow that turns billions of detected events into actionable Smooth Cruiser scores.

Once scores have been computed, they need to be made available to users with low latency and high availability. To achieve this, the final scores are stored in DynamoDB, a key-value database optimized for fast lookups at scale. This allows the Lyft Driver app to retrieve on demand Driver’s latest scores easily, without unnecessary query complexity.

Because user activity can vary significantly throughout the day, the service is designed to scale horizontally, allowing it to handle spikes in traffic while maintaining consistent response times. This architecture keeps score retrieval fast, scalable, and independent from the data processing pipeline, ensuring that Drivers can access their Smooth Cruiser Report whenever they need it.

Press enter or click to view image in full size

## **PART 2: BUILT FOR TRANSPARENCY**

### The Gap

Smooth Cruiser was designed from the beginning to be an objective tool, using normalization to account for local conditions and peer behavior. As we developed the platform, user research highlighted that Drivers value understanding the context behind their scores. This insight helped us recognize an opportunity to evolve the experience, moving beyond providing a score to offering full visibility into the methodology. By explaining how factors like local environment and regional benchmarks influence the results, we can empower Drivers with the information they need to understand their own patterns and take proactive steps in their driving journey for the Riders they serve.

### Score Details Pages

Score Details Pages are where we show Drivers how their score works. Each behavior the score tracks gets its own screen, smooth braking, smooth steering, vehicle speed, and mounted phone, and each page is built to help Drivers understand why their score is moving.

Instead of handing a Driver a number and leaving them to guess, the page lays out the data behind it. The trend for the week sits up top, and below it are the specific rides that shaped the score, each with its distance, length, and date, so a Driver can look at a dip on Friday and trace it straight back to the trip that caused it.

The scores update once a day. We process every ride the following day, which means anything you drive today shows up tomorrow.

Press enter or click to view image in full size

## WHY THIS MATTERS

Our immediate goal is to empower Drivers and Riders by creating a great experience. This includes giving Drivers tools that are real-world based and transparent, allowing them to deliver smoother rides to Riders.

When developing Smooth Cruiser, drivers wanted a score that reflected real-world conditions. We are focused on building Smooth Cruiser to provide that nuance and transparency, ensuring Drivers have additional information to provide their services to Riders.

## **WHAT’S NEXT**

Smooth Cruiser is a powerful tool for Drivers to understand their driving and better serve Riders, and we are committed to making it even more transparent and useful. The infrastructure we have built provides a strong foundation to go further, allowing us to incorporate more context, deeper visibility, and near real-time insights. We eagerly await other pieces of Driver feedback and are exploring new ways to enhance the experience to ensure our platform remains a helpful partner for every Driver on the road.

*Lyft is hiring! If you’re passionate about working for Lyft, visit*[*Lyft Careers*](https://www.lyft.com/careers)*to see our openings.*
