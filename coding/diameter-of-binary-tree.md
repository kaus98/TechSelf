---
title: "Diameter of Binary Tree"
category: "Trees"
difficulty: "Easy"
importance: "Low"
companies: ["Meta", "Wix", "Nutanix", "Roblox", "Verkada", "Oracle"]
tags: ["tree", "dfs", "recursion"]
---

## Problem

Given the root of a binary tree, return the length of the longest path between any two nodes. The path may or may not pass through the root. The length is counted in edges.

**Example:** a tree where the longest path has 3 edges → `3`.

## Brute force

### Explanation
For every node, compute the height of its left subtree and its right subtree. The longest path through that node is the sum of those two heights. Take the maximum over all nodes. Computing each height from scratch repeats work for every node.

### Pseudocode
```text
best = 0
for each node v in tree:
    best = max(best, height(v.left) + height(v.right))
return best

height(node):
    if node is null: return 0
    return 1 + max(height(node.left), height(node.right))
```

**Time:** O(n²) for a skewed tree · **Space:** O(h) for recursion

## Optimized (one DFS, track diameter while computing heights)

### Explanation
A single depth-first search can return each subtree's height and update the diameter at the same time. At each node, the best path through it is the sum of its two child heights. Each node is visited once.

### Pseudocode
```text
best = 0
function depth(node):
    if node is null: return 0
    left = depth(node.left)
    right = depth(node.right)
    best = max(best, left + right)
    return 1 + max(left, right)
depth(root)
return best
```

**Time:** O(n) · **Space:** O(h) for recursion

## Code

### Brute force

**JavaScript**

```javascript
function diameterOfBinaryTree(root) {
  const height = n => (n ? 1 + Math.max(height(n.left), height(n.right)) : 0)
  const nodes = []
  const collect = n => {
    if (n) {
      nodes.push(n)
      collect(n.left)
      collect(n.right)
    }
  }
  collect(root)
  let best = 0
  for (const n of nodes) best = Math.max(best, height(n.left) + height(n.right))
  return best
}
```

**Python**

```python
def diameterOfBinaryTree(root):
    def height(n):
        return 1 + max(height(n.left), height(n.right)) if n else 0

    nodes = []

    def collect(n):
        if n:
            nodes.append(n)
            collect(n.left)
            collect(n.right)

    collect(root)
    return max([height(n.left) + height(n.right) for n in nodes] + [0])
```

### Optimized

**JavaScript**

```javascript
function diameterOfBinaryTree(root) {
  let best = 0
  const depth = n => {
    if (!n) return 0
    const l = depth(n.left)
    const r = depth(n.right)
    best = Math.max(best, l + r)
    return 1 + Math.max(l, r)
  }
  depth(root)
  return best
}
```

**Python**

```python
def diameterOfBinaryTree(root):
    best = 0

    def depth(n):
        nonlocal best
        if not n:
            return 0
        l = depth(n.left)
        r = depth(n.right)
        best = max(best, l + r)
        return 1 + max(l, r)

    depth(root)
    return best
```
