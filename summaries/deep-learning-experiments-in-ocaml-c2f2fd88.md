---
title: "Deep learning experiments in OCaml"
article: "deep-learning-experiments-in-ocaml-c2f2fd88.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/deep-learning-experiments-in-ocaml/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:05:29+00:00"
---

# Summary: Deep learning experiments in OCaml

## Summary
This article details the reproduction of classical deep learning experiments, such as Neural Style Transfer and character-level language modeling, using OCaml instead of Python with TensorFlow. The implementation leverages TensorFlow's data flow graphs and its OCaml bindings, allowing for functional definition of models like VGG-19 and LSTM units. The experiments demonstrated the feasibility of using OCaml for ML, yielding results like generated text resembling OCaml code, despite noting that the ecosystem and debugging capabilities still have rough edges.

## Key points
- Used OCaml as the programming language to train deep learning models on a GPU via TensorFlow.
- Implemented Neural Style Transfer using a pre-trained VGG-19 CNN architecture.
- Defined an LSTM unit in OCaml, showcasing its functional representation.
- TensorFlow bindings provide an API to describe complex neural network architectures functionally.
- OCaml nodes are typed as polymorphic variants (`'a Node.t`), allowing compile-time checking of operations (e.g., `sqrt`).
- The character-level language model was implemented using two stacked LSTMs trained on a corpus of 27 thousand lines of OCaml code.
- The OCaml implementation of the character RNN successfully generated text with correct structure and English-like comments.
- Drawbacks noted include an underdeveloped OCaml ML ecosystem and difficult shape error debugging.

## Why it matters
Software engineers and data practitioners should care because this demonstrates that robust, type-safe functional languages like OCaml can be effectively used for deep learning, offering compile-time guarantees that can prevent runtime failures common in Python-based ML scripts.
