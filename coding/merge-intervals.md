---
title: "Merge Intervals"
category: "Sorting & Intervals"
difficulty: "Medium"
importance: "High"
companies: ["Darwinbox", "Grammarly", "Grubhub", "Ripple", "Tesco", "Tesla"]
tags: ["array", "sorting", "intervals"]
---

## Problem

Given an array of intervals `[start, end]`, merge all overlapping intervals and return the non-overlapping result.

**Example:** `[[1, 3], [2, 6], [8, 10], [15, 18]]` → `[[1, 6], [8, 10], [15, 18]]`.

## Brute force

### Explanation
Repeatedly search for any two intervals that overlap, merge them into one, and start over. Stop when a full pass finds no overlaps.

### Pseudocode
```text
merged = copy of intervals
changed = true
while changed:
    changed = false
    for each pair (a, b) in merged:
        if a overlaps b:
            replace a and b with [min(starts), max(ends)]
            changed = true
            break
return merged
```

**Time:** O(n³) in the worst case (repeated passes, each with pair checks) · **Space:** O(n)

## Optimized (sort, then scan)

### Explanation
Sort the intervals by start time. Then walk through them in order. An interval overlaps the last merged interval exactly when its start is at or before that interval's end. In that case, extend the end. Otherwise, start a new merged interval.

### Pseudocode
```text
sort intervals by start
merged = [intervals[0]]
for each [s, e] in intervals[1..]:
    last = merged[last index]
    if s <= last.end:
        last.end = max(last.end, e)
    else:
        append [s, e] to merged
return merged
```

**Time:** O(n log n) (dominated by the sort) · **Space:** O(n) for the output
