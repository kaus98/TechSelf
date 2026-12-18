---
title: "Time Based Key-Value Store"
category: "Design"
difficulty: "Medium"
importance: "Medium"
companies: ["Axon", "Compass", "Confluent", "Flexport", "Coinbase", "Netflix"]
tags: ["design", "hash map", "binary search"]
---

## Problem

Design a time-based key-value store with two operations:
- `set(key, value, timestamp)` stores a value for a key at a timestamp. Timestamps for the same key are strictly increasing.
- `get(key, timestamp)` returns the value stored for that key at the latest timestamp that is less than or equal to the given timestamp. If there is none, return an empty string.

**Example:** `set("foo", "bar", 1)`, `get("foo", 1)` → `"bar"`, `get("foo", 3)` → `"bar"`.

## Brute force

### Explanation
Store every `(timestamp, value)` pair for each key in a list. For `get`, scan the list and keep the value with the largest timestamp that does not exceed the requested one.

### Pseudocode
```text
store = map from key to list of (timestamp, value)
set(key, value, t): append (t, value) to store[key]
get(key, t):
    best = ""
    for (ts, v) in store[key]:
        if ts <= t: best = v
    return best
```

**Time:** `set` O(1), `get` O(n) · **Space:** O(total entries)

## Optimized (binary search over sorted timestamps)

### Explanation
Timestamps for a key arrive in increasing order, so each key's list is already sorted. For `get`, binary-search for the last timestamp that is at most the requested one.

### Pseudocode
```text
store = map from key to lists: times, values
set(key, value, t): append t to times[key], value to values[key]
get(key, t):
    if key not in store: return ""
    i = last index in times[key] where times[key][i] <= t   (binary search)
    if none: return ""
    return values[key][i]
```

**Time:** `set` O(1), `get` O(log n) · **Space:** O(total entries)
