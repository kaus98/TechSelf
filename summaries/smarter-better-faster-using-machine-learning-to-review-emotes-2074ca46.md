---
title: "Smarter, Better, Faster: Using Machine Learning to Review Emotes"
article: "smarter-better-faster-using-machine-learning-to-review-emotes-2074ca46.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2022/06/22/smarter-better-faster-using-machine-learning-to-review-emotes/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:16:00+00:00"
---

# Summary: Smarter, Better, Faster: Using Machine Learning to Review Emotes

## Summary
Twitch developed a machine learning model to automatically review custom emote submissions, helping safety specialists manage the rapidly growing volume of new emotes. The model performs a multi-class classification on pairs of emote images and their corresponding alphanumeric codes, utilizing transfer learning for efficiency. By implementing parallelized data collection and in-memory caching, the training time was reduced by almost double, allowing for faster iteration. This results in a large chunk of emotes being automatically approved, streamlining the review process for Twitch's community guidelines.

## Key points
- The model reviews custom emote submissions by classifying them based on whether they violate Twitch's Community Guidelines.
- Training data consists of 112x112 pixel emote images, their alphanumeric codes, and their primary violation category.
- The architecture uses transfer learning: image embeddings from a MobileNetV2 (pre-trained on ImageNet) and text embeddings from an internally developed GRU.
- The image and text embeddings are concatenated and passed through dense layers to predict the violating class.
- LIME was used to interpret the model, showing it bases decisions on specific image parts (e.g., the "Y" and "A" in a violation).
- Initial training took over a day due to processing millions of images.
- Training time was reduced by nearly double through parallelizing data collection (downloading 20 images at once) and using in-memory caching/larger AWS instances.

## Why it matters
Software engineers and data practitioners interested in applied ML, especially in content moderation or safety, should care because this demonstrates a practical, high-impact system built using transfer learning and optimization techniques.
