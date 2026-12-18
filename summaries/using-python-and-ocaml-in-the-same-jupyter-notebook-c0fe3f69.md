---
title: "Using Python and OCaml in the same Jupyter notebook"
article: "using-python-and-ocaml-in-the-same-jupyter-notebook-c0fe3f69.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/using-python-and-ocaml-in-the-same-jupyter-notebook/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:47:37+00:00"
---

# Summary: Using Python and OCaml in the same Jupyter notebook

## Summary
Jane Street leverages OCaml for its production systems but finds Python highly effective for rapid iteration in tasks like quantitative research. To bridge this gap, they built a system leveraging `pyml` to allow seamless calling between OCaml and Python. This solution provides transparent access, enabling both languages to run within the same Jupyter notebook while exchanging values effortlessly. The outcome is a highly productive environment where engineers can mix and match OCaml and Python code within a single notebook cell.

## Key points
- OCaml is used across Jane Street's production systems, including FPGA design, web development, and machine learning.
- The solution builds upon `pyml` to provide OCaml bindings to the Python C API.
- A PPX extension (`ppx_python`) automates value conversion between OCaml and Python, supporting complex types like records and options.
- The `pythonlib` library simplifies creating Python bindings to OCaml services, inspired by Core's command-line processing.
- OCaml functions can be called from Python, and vice versa, with automatic type checking and documentation generation.
- Bindings for the OCaml `toploop` module allow evaluating OCaml expressions directly in Python environments.
- Custom Jupyter magics (`%%ocaml`) and inline syntax (`%ocaml`) facilitate easy execution and wrapping of OCaml code within Python cells.

## Why it matters
Software engineers and data practitioners working with both OCaml and Python can drastically improve their development workflow by eliminating context switching and enabling seamless cross-language interaction within Jupyter notebooks.
