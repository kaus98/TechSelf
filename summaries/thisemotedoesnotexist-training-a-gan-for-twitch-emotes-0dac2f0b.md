---
title: "ThisEmoteDoesNotExist: Training a GAN for Twitch Emotes"
article: "thisemotedoesnotexist-training-a-gan-for-twitch-emotes-0dac2f0b.md"
source: "Twitch Engineering Blog"
url: "https://blog.twitch.tv/en/2019/07/24/thisemotedoesnotexist-training-a-gan-for-twitch-emotes/"
model: "Gemma-4-E4B"
generated_at: "2026-12-16T21:28:01+00:00"
---

# Summary: ThisEmoteDoesNotExist: Training a GAN for Twitch Emotes

## Summary
This project aimed to train a Generative Adversarial Network (GAN) to generate photo-realistic Twitch emotes, starting with a custom Progressive Growing GAN (PGGAN) implementation. After initial attempts yielded visually consistent but rough low-resolution results, the author switched to a research-caliber PGGAN implementation and trained it on a full dataset of $\sim$2 million emotes. The initial training resulted in a "mess" of disjointed text and blurred faces, leading to the realization that the training set's high variety caused the GAN to over-generalize. By refining the dataset using shared `emote_suffix`es, the quality improved significantly, though issues like mirrored text pointed to configuration errors.

## Key points
- The project involved scraping $\sim$2 million Twitch emote image assets in three sizes (28x28, 56x56, 112x112).
- An initial custom PGGAN was built, starting at 7x7 and growing up to 112x112, but suffered from generator collapse when trying to reach 28x28.
- The author adopted a TensorFlow PGGAN implementation for stability and tooling, padding emotes to 128x128 for training.
- The initial training on the full dataset resulted in poor quality due to the mix of styles (cartoon, realistic faces, text, hearts), causing over-generalization.
- The minibatch standard deviation layer in the discriminator was identified as exacerbating the over-generalization issue on the highly varied dataset.
- A refined dataset was created by grouping emotes by shared `emote_suffix` (e.g., "Hype").
- Training on the refined dataset showed better results (recognizable faces and "hype" text), but introduced mirrored text, indicating a configuration error.

## Why it matters
Software engineers and data practitioners should care because this demonstrates that model architecture alone is not sufficient; dataset curation and meticulous configuration validation are critical steps for achieving high-quality generative results.
