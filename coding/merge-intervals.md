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

## Code

### Brute force

**JavaScript**

```javascript
function merge(intervals) {
  const list = intervals.map(x => [...x])
  let changed = true
  while (changed) {
    changed = false
    outer: for (let i = 0; i < list.length; i++) {
      for (let j = i + 1; j < list.length; j++) {
        const a = list[i]
        const b = list[j]
        if (a[0] <= b[1] && b[0] <= a[1]) {
          list[i] = [Math.min(a[0], b[0]), Math.max(a[1], b[1])]
          list.splice(j, 1)
          changed = true
          break outer
        }
      }
    }
  }
  return list.sort((x, y) => x[0] - y[0])
}
```

**Python**

```python
def merge(intervals):
    lst = [list(x) for x in intervals]
    changed = True
    while changed:
        changed = False
        for i in range(len(lst)):
            for j in range(i + 1, len(lst)):
                a, b = lst[i], lst[j]
                if a[0] <= b[1] and b[0] <= a[1]:
                    lst[i] = [min(a[0], b[0]), max(a[1], b[1])]
                    del lst[j]
                    changed = True
                    break
            if changed:
                break
    return sorted(lst)
```

### Optimized

**JavaScript**

```javascript
function merge(intervals) {
  const sorted = [...intervals].sort((a, b) => a[0] - b[0])
  const out = []
  for (const [start, end] of sorted) {
    const last = out[out.length - 1]
    if (last && start <= last[1]) last[1] = Math.max(last[1], end)
    else out.push([start, end])
  }
  return out
}
```

**Python**

```python
def merge(intervals):
    out = []
    for start, end in sorted(intervals):
        if out and start <= out[-1][1]:
            out[-1][1] = max(out[-1][1], end)
        else:
            out.append([start, end])
    return out
```
