---
title: "L2 Regularization and Batch Norm"
article: "l2-regularization-and-batch-norm-d67c5c02.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/l2-regularization-and-batch-norm/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:27:18+00:00"
---

# Summary: L2 Regularization and Batch Norm

## Summary
When L2 regularization (weight decay) is used with batch normalization in a convolutional neural network, the L2 penalty loses its original regularizing effect, becoming functionally equivalent to an adaptive adjustment of the learning rate. Specifically, the weight decay mechanism, which normally favors smoother models by penalizing large weights, is circumvented because batch norm makes the network output invariant to the scale of the weights. This interaction causes the gradients to scale inversely with the weight magnitude, effectively decaying the learning rate over time as weights grow.

## Key points
- L2 regularization adds a penalty term (sum of squared weights) to the loss function, causing weights to decay towards zero during gradient descent.
- Batch normalization normalizes the mean and scale of per-channel activations, making the network output invariant to the scale of previous layer activations.
- When both are used, the L2 penalty's influence on the network's output is nullified because the output is scale-invariant.
- The regularization mechanism is broken because all weights are "equally happy" at the decayed value, meaning weight decay cannot preferentially favor important weights over noisy ones.
- The primary new role of L2 regularization becomes controlling the effective learning rate.
- Scaling the model weights ($\mathbf{W}$) by a factor of $\alpha$ causes the gradients ($\nabla L$) to scale by a factor of $1/\alpha$.
- This gradient scaling means that as weights grow (which they tend to do without constraint), the relative step sizes shrink quadratically, causing the learning rate to decay.

## Why it matters
Software engineers and data practitioners should care because this interaction dictates how they should implement weight decay when using batch normalization, suggesting that L2 regularization is not just a regularization technique, but a crucial mechanism for managing the learning rate schedule.
