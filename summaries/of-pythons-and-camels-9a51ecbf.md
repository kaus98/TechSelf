---
title: "Of Pythons and Camels"
article: "of-pythons-and-camels-9a51ecbf.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/of-pythons-and-camels/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:32:13+00:00"
---

# Summary: Of Pythons and Camels

## Summary
This article details the application of Transfer Learning to classify images of pythons versus camels using OCaml and a pre-trained ResNet-18 model. The process focuses on using the pre-trained model as a feature extractor, where the weights are frozen while a new binary classifier is trained on the extracted features. By training this small linear classifier, the system achieved near 100% accuracy on the initial dataset, and over 90% accuracy on a more challenging subset distinguishing between Arabian and Bactrian camels.

## Key points
- Transfer Learning reuses a model trained on a large dataset (ImageNet) to specialize it for a smaller, related task, significantly reducing training time and data needs.
- The implementation uses a ResNet-18 model, which was originally trained on ImageNet.
- Two main training alternatives are discussed: finetuning the entire model or using the model as a feature extractor (the focus of this post).
- The initial dataset consists of 249 python images and 822 camel images extracted from the Open Images Dataset V5.
- The feature extraction process involves running the pre-trained ResNet model on the dataset, resulting in a 512-value feature vector per sample.
- Training the binary classifier involves using gradient descent (specifically SGD) to optimize the cross-entropy loss over 20 epochs.
- The initial classification achieved near 100% accuracy, and a more complex classification (Arabian vs. Bactrian camels) achieved over 90% test accuracy.

## Why it matters
Software engineers and data practitioners should care because this demonstrates a highly efficient, practical method for building high-performing machine learning models with limited resources, specifically within the OCaml ecosystem.
