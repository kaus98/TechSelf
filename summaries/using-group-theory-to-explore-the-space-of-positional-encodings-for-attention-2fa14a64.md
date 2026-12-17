---
title: "Using group theory to explore the space of positional encodings for attention"
article: "using-group-theory-to-explore-the-space-of-positional-encodings-for-attention-2fa14a64.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/using-group-theory-to-explore-positional-encodings-attention/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:35:06+00:00"
---

# Summary: Using group theory to explore the space of positional encodings for attention

## Summary
The article explores the mathematical space of possible positional encodings for attention mechanisms, finding that desirable encodings must form a one-parameter group. By imposing linearity, translation invariance, and continuity, the space is constrained to specific families, most of which are already in use. The analysis reveals that diagonalizable generators lead to distinct encoding types (exponential growth, NoPE, exponential decay), while defective generators introduce unique structures.

## Key points
- Positional encodings modify the attention dot product via time-dependent functions $F(t)$ and $G(t)$ such that the score becomes $F(t)^\top G(s)$.
- A desirable positional encoding must satisfy Linearity, Translation Invariance ($\text{Score}(t+s, t) = \text{Score}(t, 0)$), and Continuity.
- These constraints force the encoding to be a one-parameter group, meaning it is parameterized by a generator matrix $A$.
- Diagonalizable generators allow decomposition into 1D (exponential decay/growth) or 2D subspaces (rotation).
- The 2D rotation case yields the real canonical form, leading to constant-frequency rotations, which includes RoPE and exponentially damped RoPE (used in RetNet and Mamba-3).
- Defective generators lead to Jordan blocks, exemplified by the matrix $\begin{pmatrix} \lambda & 1 \\ 0 & \lambda \end{pmatrix}$, which appears in certain dynamic systems.

## Why it matters
Software engineers and data practitioners should care because this mathematical framework confirms that most state-of-the-art positional encodings are theoretically sound and limits the search space for new, superior methods.
