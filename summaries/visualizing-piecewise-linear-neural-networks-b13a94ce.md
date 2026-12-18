---
title: "Visualizing piecewise linear neural networks"
article: "visualizing-piecewise-linear-neural-networks-b13a94ce.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/visualizing-piecewise-linear-neural-networks/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:48:52+00:00"
---

# Summary: Visualizing piecewise linear neural networks

## Summary
Piecewise-linearity is a property where a function can be decomposed into linear segments, and neural networks, particularly those using ReLU activations, are constrained to learn continuous piecewise-linear functions. For a network with two inputs and 8 ReLU neurons, the arrangement of these linear segments forms a polyhedral complex, where only 37 out of $2^8$ possible activation patterns are feasible in 2D. By composing multiple layers, these regions become more complex, leading to the emergence of circular structures, which can be visualized in 3D.

## Key points
- Piecewise-linearity allows a function to be broken down into linear parts.
- The ReLU activation function itself can be broken into two linear sections joined at the origin.
- A single layer with two inputs and 8 ReLU neurons creates a polyhedral complex, with 37 feasible activation patterns in 2D.
- The composition of two linear functions results in straight lines within each region carved by the first layer, which may kink at boundaries.
- The computation algorithm iterates through parent regions, testing every possible activation pattern for the current layer to determine feasible regions.
- The process generates regions whose output values can be color-coded, leading to visualizations like the Jane Street rings.
- The visualization can track how the polyhedral complex evolves as network weights change, moving from a few polygons (untrained) to many (trained).

## Why it matters
Software engineers and data practitioners should care because this visualization technique provides theoretical insight into the structure of neural network behavior, moving beyond the "black-box" perception. It allows for the detailed understanding of how network weights define the function's geometry.
