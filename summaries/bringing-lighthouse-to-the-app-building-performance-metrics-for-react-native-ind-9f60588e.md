---
title: "Bringing Lighthouse to the App: Building Performance Metrics for React Native - Indeed Engineering Blog"
article: "bringing-lighthouse-to-the-app-building-performance-metrics-for-react-native-ind-9f60588e.md"
source: "Indeed Engineering"
url: "https://engineering.indeedblog.com/blog/2026/03/bringing-lighthouse-to-the-app-building-performance-metrics-for-react-native/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T19:38:43+00:00"
---

# Summary: Bringing Lighthouse to the App: Building Performance Metrics for React Native - Indeed Engineering Blog

## Summary
Indeed developed and open-sourced a React Native repository to bring Lighthouse-style performance measurement to mobile applications, moving beyond their traditional web-first focus. The solution adapts Core Web Vitals—TTFF, TTI, and FID—and sets stricter thresholds (e.g., TTFF < 300ms) because native apps are expected to be faster than web counterparts. Integrating this system via a single React hook allows for automated measurement, leading to real-world results like an average ViewJob score of 81, which provides a single, actionable performance indicator.

## Key points
- The solution is an open-sourced React Native repository (`indeedeng/react-native-lighthouse`).
- It utilizes Core Web Vitals adapted for React Native's threading model.
- **Metrics:** Time to First Frame (TTFF, analog to LCP), Time to Interactive (TTI), and First Input Delay (FID).
- **Thresholds:** Significantly stricter than web standards (e.g., TTFF > 800ms is poor, compared to web's < 2.5s "good").
- Integration is achieved via a single `usePerformanceMeasurement` React hook.
- Implementation relies on `InteractionManager` for TTFF, component self-reporting for TTI, and `PanResponder` for FID capture.
- A composite score (0-100) is calculated using weights: TTI (0.45), FID (0.30), TTFF (0.25).
- Real-world results on ViewJob showed an average score of 81 and a P75 score of 95.

## Why it matters
Software engineers and data practitioners building React Native apps should care because this tool provides standardized, actionable performance metrics, allowing them to track regressions and improvements with confidence. It is crucial for companies transitioning from web-first to app-first strategies.
