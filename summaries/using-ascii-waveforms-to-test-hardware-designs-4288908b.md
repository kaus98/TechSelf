---
title: "Using ASCII waveforms to test hardware designs"
article: "using-ascii-waveforms-to-test-hardware-designs-4288908b.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/using-ascii-waveforms-to-test-hardware-designs/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:46:44+00:00"
---

# Summary: Using ASCII waveforms to test hardware designs

## Summary
Jane Street utilizes "expect tests," a system where the expected output is automatically captured by a tool and inserted into the test code, allowing for seamless verification of code behavior. When testing hardware designs, they use the Embedded Domain Specific Language, Hardcaml, which provides a cycle-accurate simulator for developing both the design and its testbench. The key outcome is a workflow where developers write code, the build system generates the correct output, and this output is accepted with minimal effort, ensuring tests remain valid across continuous integration runs.

## Key points
- Expect tests automatically capture and insert expected output into the test code, facilitating easy diff comparison.
- Hardcaml is the Embedded Domain Specific Language used for hardware design and testing at Jane Street.
- Hardcaml provides a cycle-accurate simulator for hardware development.
- The example demonstrates testing an 8-bit counter using Hardcaml.
- Tests can capture simple text outputs (e.g., `clear=0 incr=0 dout=0`).
- Waveform tests leverage `Hardcaml_waveterm` to capture time-varying signal behavior as text.
- The workflow mirrors software development, integrating well with IDEs and CI systems.
- Drawbacks include limitations on the amount of waveform information embeddable in source code and tooling improvements needed for waveform diffs.

## Why it matters
Software engineers and data practitioners should care because this methodology allows them to apply robust, automated testing practices directly to hardware design verification, significantly improving development efficiency and reliability.
