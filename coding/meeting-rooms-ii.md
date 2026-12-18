---
title: "Meeting Rooms II"
category: "Sorting & Intervals"
difficulty: "Medium"
importance: "Medium"
companies: ["Snap", "WorldQuant", "FreshWorks", "Disney", "TikTok", "Waymo"]
tags: ["array", "sorting", "heap", "intervals"]
---

## Problem

Given an array of meeting time intervals `[start, end]`, return the minimum number of conference rooms needed so that no two overlapping meetings share a room.

**Example:** `[[0, 30], [5, 10], [15, 20]]` → `2`.

## Brute force

### Explanation
For each meeting, count how many meetings are happening at its start time (including itself). The largest count is the number of rooms needed at the busiest moment.

### Pseudocode
```text
rooms = 0
for each meeting m in intervals:
    busy = 0
    for each meeting o in intervals:
        if o.start <= m.start < o.end: busy += 1
    rooms = max(rooms, busy)
return rooms
```

**Time:** O(n²) · **Space:** O(1)

## Optimized (sorted starts and ends)

### Explanation
Separate the start times and end times and sort both. Walk through the events in time order. A start needs a new room, and an end frees one. Track the highest number of rooms in use at any moment. Processing ends before starts at equal times lets a room be reused immediately.

### Pseudocode
```text
starts = sorted start times
ends = sorted end times
rooms = 0, best = 0
i = 0, j = 0
while i < n:
    if starts[i] < ends[j]:
        rooms += 1
        best = max(best, rooms)
        i += 1
    else:
        rooms -= 1
        j += 1
return best
```

**Time:** O(n log n) (dominated by the sorts) · **Space:** O(n)
