---
title: "Validate Binary Search Tree"
category: "Trees"
difficulty: "Medium"
importance: "Low"
companies: ["Wix", "Millennium", "Bloomberg", "Asana", "Yahoo", "Microsoft"]
tags: ["tree", "bst", "recursion"]
---

## Problem

Given the root of a binary tree, determine whether it is a valid binary search tree. In a valid BST, every node's value is greater than all values in its left subtree and less than all values in its right subtree.

**Example:** a root 5 with left child 1 and right child 4 (whose children are 3 and 6) → `false`, because 4 is in the right subtree of 5 but is smaller than 5.

## Brute force

### Explanation
For each node, check every node in its left subtree (must be smaller) and every node in its right subtree (must be larger). Any violation means the tree is not a valid BST.

### Pseudocode
```text
for each node v in tree:
    for each u in left subtree of v:
        if u.value >= v.value: return false
    for each w in right subtree of v:
        if w.value <= v.value: return false
return true
```

**Time:** O(n²) for a skewed tree · **Space:** O(h)

## Optimized (pass down valid bounds)

### Explanation
Every node must lie strictly between a lower bound and an upper bound, inherited from its ancestors. Start with no bounds. Going left tightens the upper bound to the current value. Going right tightens the lower bound. A single pass checks every node against its bounds.

### Pseudocode
```text
function valid(node, low, high):
    if node is null: return true
    if node.value <= low or node.value >= high: return false
    return valid(node.left, low, node.value) and valid(node.right, node.value, high)
return valid(root, -infinity, +infinity)
```

**Time:** O(n) · **Space:** O(h)

## Code

### Brute force

**JavaScript**

```javascript
function isValidBST(root) {
  const values = n => (n ? [n.val, ...values(n.left), ...values(n.right)] : [])
  const nodes = []
  const collect = n => {
    if (n) {
      nodes.push(n)
      collect(n.left)
      collect(n.right)
    }
  }
  collect(root)
  return nodes.every(n => values(n.left).every(v => v < n.val) && values(n.right).every(v => v > n.val))
}
```

**Python**

```python
def isValidBST(root):
    def values(n):
        return [n.val] + values(n.left) + values(n.right) if n else []

    nodes = []

    def collect(n):
        if n:
            nodes.append(n)
            collect(n.left)
            collect(n.right)

    collect(root)
    return all(all(v < n.val for v in values(n.left)) and all(v > n.val for v in values(n.right)) for n in nodes)
```

### Optimized

**JavaScript**

```javascript
function isValidBST(root) {
  const check = (n, low, high) => {
    if (!n) return true
    if (n.val <= low || n.val >= high) return false
    return check(n.left, low, n.val) && check(n.right, n.val, high)
  }
  return check(root, -Infinity, Infinity)
}
```

**Python**

```python
def isValidBST(root):
    def check(n, low, high):
        if not n:
            return True
        if n.val <= low or n.val >= high:
            return False
        return check(n.left, low, n.val) and check(n.right, n.val, high)

    return check(root, float('-inf'), float('inf'))
```
