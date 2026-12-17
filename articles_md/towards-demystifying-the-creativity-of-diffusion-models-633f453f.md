---
title: "Towards demystifying the creativity of diffusion models"
source: "Google Research Blog"
source_id: "google-research-blog"
category: "company"
url: "https://research.google/blog/towards-demystifying-the-creativity-of-diffusion-models/"
author: ""
published: "2026-07-15"
fetched_at: "2026-12-16T20:34:31+00:00"
tags: []
---

# Towards demystifying the creativity of diffusion models

_Original: https://research.google/blog/towards-demystifying-the-creativity-of-diffusion-models/_

![Towards demystifying the creativity of diffusion models](https://storage.googleapis.com/gweb-research2023-media/original_images/Interpolation-effect-1.gif)

July 15, 2026

Zhengdao Chen, Research Scientist, Google Research

We show that a diffusion model’s creativity (its ability to generate novel data, rather than just memorize its training set) is a mathematical consequence of neural networks learning a "smoothed" version of the score function, driving the model to interpolate between training data points along the hidden data manifold.

## Quick links

- Paper
- Code

[Diffusion models](https://en.wikipedia.org/wiki/Diffusion_model) are currently one of the most powerful types of tools for generative tasks that require complex and local structures, such as image generation and molecular discovery. They’ve shown an exciting capability to generalize beyond their training data and, in this sense, exhibit “creativity”. For instance, after being trained with datasets of actual images, they can transform random noise samples into novel, high-quality images.

While this creative capability is impressive, it raises an intriguing question: where does it come from? Understanding the answer to this question is an important step towards demystifying the “black-box” nature of diffusion-based generative AI.

To that end, in "[On the Interpolation Effect of Score Smoothing in Diffusion Models](https://arxiv.org/pdf/2502.19499v3)", presented at [ICLR 2026](https://iclr.cc/virtual/2026/poster/10009816), we build upon the prior research literature and dive into the mathematics of diffusion models to answer this question. We show that a model’s creativity isn’t a random fluke. Instead, it is a consequence of how [neural network](https://en.wikipedia.org/wiki/Neural_network_(machine_learning)) training naturally "smooths" the transformation from noise back to the data during the generation process.

## Understanding denoising

Training a diffusion model begins with taking a set of real training data samples — like cat photos — and intentionally corrupting them with noise until they become completely unrecognizable. The model is then trained to reverse this corruption step-by-step so that it can reconstruct a realistic-looking image from pure noise, a process called [denoising](https://arxiv.org/pdf/1503.03585).

If the model learns to perform this denoising process perfectly based only on its training samples, it should produce carbon copies of them during deployment time as well (a behavior known as [memorization](https://arxiv.org/pdf/2301.13188)). In this scenario, the model acts as a retrieval tool rather than as a creative engine capable of generating novel outputs.

In practice, however, diffusion models usually do more than just memorize; they generalize to generate new data samples.

To understand how diffusion models actually denoise data, imagine random noise as a cloud of gas particles scattered across a room, where a “force field” pulls each particle in a specific direction until they form a meaningful shape. In a diffusion model, the moving particles are individual data points undergoing denoising. The “force field” is the [score function](https://en.wikipedia.org/wiki/Informant_(statistics)) (SF), which is learned from the training data and dictates where the particles should flow at any given moment.

If the model relies on a score function learned perfectly from the training data, the force field will drive the particles into positions that exactly replicate the training data points (i.e., memorization).

![A flow diagram shows an image of a handwritten digit undergoing a forward process of adding noise until it becomes random pixels. Green arrows point backward, illustrating a denoising process guided by a Score Function (SF). This represents the core mechanism of score-based generative models.](https://storage.googleapis.com/gweb-research2023-media/images/Interpolation-effect-2.width-1250.png)

*The score function drives the denoising process which turns pure noise into meaningful data (e.g., images).*

## Diffusion model creativity: The 1-dimension example

We discovered that the creativity of diffusion models actually originates from the approximate nature of how neural networks typically learn: imperfect training due to [regularization](https://en.wikipedia.org/wiki/Regularization_(mathematics)) naturally leads to a slight blurring of the learned score function in a process called “score smoothing” ([Scarvelis et al., TMLR 2025](https://arxiv.org/pdf/2310.12395)). This, in turn, causes the denoising process to generate data that [interpolates](https://en.wikipedia.org/wiki/Interpolation) (in other words, fall in the space between) the training points, thus creating new and plausible data samples.

Imagine a one-dimensional world with only two training data points: +1 and -1. At late stages of the denoising process, the “perfect” score function looks like the curvy gray line in the figure below, which has a steep change of sign halfway between the two points, meaning a rapid switch in the direction of pull near 0. In other words, the whole space is divided almost sharply into two, with particles on the left pulled towards -1 and particles on the right pulled towards +1. In the end, every particle converges to one of the two training data points, and thus, memorization occurs.

![A 1D visualization plots a grey "Perfect" Score Function curve against position, with training data marked at -1 and 1.](https://storage.googleapis.com/gweb-research2023-media/images/Interpolation-effect-3.width-1250.png)

*The “perfect” score function drives the denoising process to collapse onto the training data, thus leading to memorization (the background color and its opaqueness indicate the direction and strength of the pull: red for rightward, blue for leftward).*

In practice, however, diffusion models don’t have access to the “perfect” score function but use an approximate version learned by a neural network. Because of the regularization effect of [weight decay](https://arxiv.org/abs/1711.05101) during training, neural networks have a hard time learning functions with these sharp cliffs. Instead, they tend to learn smoother versions of the “perfect” score function, softening the steep drop into a gentler slope. To illustrate this, we set up an experiment to train two-layer [ReLU](https://en.wikipedia.org/wiki/Rectified_linear_unit) neural networks to fit the score function in a 1-D example, with the neural networks’ parameters optimized by the popular [AdamW algorithm](https://optax.readthedocs.io/en/latest/api/optimizers.html#optax.adamw) under varying degrees of weight decay (WD).

![This graph compares a grey "Perfect" Score Function curve with four learned score functions at different weight decay (WD) values. As the weight decay parameter increases from 1 to 7, the learned curves deviate from the perfect curve, becoming increasingly linear between the training data points at -1 and 1.](https://storage.googleapis.com/gweb-research2023-media/images/Interpolation-effect-4.width-1250.png)

*Neural networks trained under regularization learn smoother versions of the score function.*

The stronger the weight decay is, the smoother the learned score function is in the middle area, meaning that particles in that region flow slower than before and will eventually rest within the “interpolation zone” between the two training data points.

![Two panels compare particle dynamics under a perfect score function versus a learned score function as noise levels decrease.](https://storage.googleapis.com/gweb-research2023-media/images/Interpolation-effect-5.width-1250.png)

*Score smoothing creates an “interpolation zone” between training data points.*

In the paper, we quantify this connection by combining the function-space theory of neural network regularization ([Savarese et al., COLT 2019](https://proceedings.mlr.press/v99/savarese19a.html)) with the mathematics of denoising. Furthermore, our [experiments](https://github.com/google-research/diffusion-score-smoothing) also show that even without explicit regularization strategies such as weight decay, score smoothing can also result from the [*implicit* regularization](https://chinmayhegde.github.io/fodl/generalization01/) effect found in neural networks trained by gradient-based algorithms, which has also been studied by other works such as [Vastola (ICLR 2025)](https://arxiv.org/pdf/2504.12532), [Wang and Pehlevan (NeurIPS 2025)](https://arxiv.org/pdf/2503.03206) and [Bonnaire et al. (NeurIPS 2025)](https://arxiv.org/pdf/2505.17638) with different techniques.

## Score smoothing facilitates manifold recovery

In the real world, complex data like high-resolution images live in high-dimensional pixel spaces rather than a simple 1-D world. The vast majority of that space, however, is just random noise that is meaningless to the human eye. Only a small fraction of the data points in that space correspond to recognizable images, and they live in what’s called the [data manifold](https://en.wikipedia.org/wiki/Manifold_hypothesis) (like a sheet tucked inside a larger space). The shape and location of the data manifold are not known by the model in advance. Thus, image generation can be considered as a task of [manifold recovery](https://arxiv.org/pdf/2206.01018), where the model needs to infer what the hidden data manifold looks like based on the finite number of training data sampled from it, and then come up with new points on the manifold which will correspond to novel and meaningful images. It turns out that score smoothing is crucial for diffusion models to achieve this.

Remarkably, in multi-dimensional settings, the effect of score smoothing manifests in a direction-dependent manner. Along directions that are parallel (or “[tangential](https://en.wikipedia.org/wiki/Tangent)”) to the hidden data manifold, it produces a similar slowing-down effect as in the 1-D scenario. However, along directions pointing towards the manifold, the "perfect" score function is already relatively smooth (in fact, just a straight line if the manifold is flat), and further smoothing does not make much difference.

Hence, instead of applying brakes to the particles' flow in every direction (which would stall them in the noisy empty space and result in the final images being blurry), score smoothing does not slow down their [convergence](https://arxiv.org/pdf/2208.05314) toward the manifold, but only reduces their tendency to collapse towards the training data along the tangential directions. In this way, the model achieves a balance between quality and novelty: the images are both realistic looking (because they successfully reached the meaningful data manifold) and new (because they settled into the blank spaces between the original training data points).

play silent looping video pause silent looping video

unmute video mute video

*In multi-dimensional settings, score smoothing induces an interpolation effect that approximates manifold learning.*

## Conclusion

Our findings suggest that what we call the “creativity" of diffusion models might actually be a predictable mathematical result. Because neural networks are never "perfectly" sharp, they create bridges that interpolate between known data. In image generation or drug discovery, this could mean the diffusion model doesn't just remember two different cat images or drug molecules it was shown; it explores the space around them to suggest a third, brand-new image or molecular configuration that combines traces of both.

Our work only serves as an initial effort towards elucidating this mechanism, and other researchers have investigated what happens when the [data distribution](https://arxiv.org/pdf/2510.02305) or the [neural network architectures](https://arxiv.org/pdf/2412.20292) grow more complex and in [conditional generation](https://arxiv.org/pdf/2512.18736) tasks. By showing that this behavior is fundamentally rooted in how neural networks learn, we can begin to intentionally build models that are better "interpolators" to ensure they remain creative engines while avoiding the pitfalls of blind memorization. We have also released the [code](https://github.com/google-research/diffusion-score-smoothing) for the numerical experiments used to generate the figures in our [paper](https://arxiv.org/pdf/2502.19499v3).

## Acknowledgements

*We thank Sreenivas Gollapudi and Ravi Kumar for supporting the project as well as Mark Simborg and Kimberly Schwede for helping to prepare this blogpost. We refer the readers to our paper for a discussion of the rich research literature on which our work is built.*

- Labels:
- Algorithms & Theory
- Generative AI
- Machine Intelligence

## Quick links

- Paper
- Code

×

❮

❯

![Interpolation-effect-2](https://storage.googleapis.com/gweb-research2023-media/original_images/Interpolation-effect-2.png)

![Interpolation-effect-3](https://storage.googleapis.com/gweb-research2023-media/original_images/Interpolation-effect-3.png)

![Interpolation-effect-4](https://storage.googleapis.com/gweb-research2023-media/original_images/Interpolation-effect-4.png)

![Interpolation-effect-5](https://storage.googleapis.com/gweb-research2023-media/original_images/Interpolation-effect-5.png)
