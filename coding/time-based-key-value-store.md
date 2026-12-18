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

## Code

### Brute force

**JavaScript**

```javascript
class TimeMap {
  constructor() { this.store = new Map() }
  set(key, value, timestamp) {
    if (!this.store.has(key)) this.store.set(key, [])
    this.store.get(key).push([timestamp, value])
  }
  get(key, timestamp) {
    let best = ''
    for (const [t, v] of this.store.get(key) || []) {
      if (t <= timestamp) best = v
    }
    return best
  }
}
```

**Python**

```python
class TimeMap:
    def __init__(self):
        self.store = {}
    def set(self, key, value, timestamp):
        self.store.setdefault(key, []).append((timestamp, value))
    def get(self, key, timestamp):
        best = ''
        for t, v in self.store.get(key, []):
            if t <= timestamp:
                best = v
        return best
```

### Optimized

**JavaScript**

```javascript
class TimeMap {
  constructor() {
    this.times = new Map()
    this.values = new Map()
  }
  set(key, value, timestamp) {
    if (!this.times.has(key)) {
      this.times.set(key, [])
      this.values.set(key, [])
    }
    this.times.get(key).push(timestamp)
    this.values.get(key).push(value)
  }
  get(key, timestamp) {
    if (!this.times.has(key)) return ''
    const times = this.times.get(key)
    let lo = 0
    let hi = times.length - 1
    let found = -1
    while (lo <= hi) {
      const mid = (lo + hi) >> 1
      if (times[mid] <= timestamp) {
        found = mid
        lo = mid + 1
      } else {
        hi = mid - 1
      }
    }
    return found === -1 ? '' : this.values.get(key)[found]
  }
}
```

**Python**

```python
from bisect import bisect_right

class TimeMap:
    def __init__(self):
        self.times = {}
        self.values = {}
    def set(self, key, value, timestamp):
        self.times.setdefault(key, []).append(timestamp)
        self.values.setdefault(key, []).append(value)
    def get(self, key, timestamp):
        times = self.times.get(key, [])
        i = bisect_right(times, timestamp)
        return self.values[key][i - 1] if i > 0 else ''
```
