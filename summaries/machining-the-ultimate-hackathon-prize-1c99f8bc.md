---
title: "Machining the ultimate hackathon prize"
article: "machining-the-ultimate-hackathon-prize-1c99f8bc.md"
source: "Jane Street Tech Blog"
url: "https://blog.janestreet.com/hackathon-keyboards/"
model: "Gemma-4-E4B"
generated_at: "2026-12-17T10:29:06+00:00"
---

# Summary: Machining the ultimate hackathon prize

## Summary
Jane Street built custom mechanical 68-key keyboards to serve as prizes for the MakeMIT hackathon, emphasizing a "maker spirit" by integrating mechanical and software design. The keyboards feature a custom-machined walnut case, a brass plate, and a PCB running QMK firmware. The construction involved designing the case in Rhino and machining it using a CNC router, and the decorative logo was programmatically generated using OCaml and Signed Distance Functions.

## Key points
- The keyboards are 68-key layouts, featuring Brown Cherry MX switches.
- Components include a wood case, a controller PCB (using QMK firmware), and a machine-cut brass plate.
- The case design was based on a 3D model created in Rhino, and the wood was cut using a CNC router (Shopbot Desktop MAX).
- The CNC process involved initial facing/contouring, an "adaptive clearing path" cut, and final angled facing to achieve a 5-degree grade.
- The PCB utilizes a pre-made design, simplifying wiring by including traces, diodes, and a microcontroller.
- The decorative brass plate features a logo defined programmatically via an OCaml DSL and Signed Distance Functions.
- The OCaml code uses Marching Squares to sample the defined shapes (like `circle`, `disk`, `notch`) into poly-lines for CAD/CAM.
- Assembly is streamlined by using pressed-in Yardley threaded inserts to mount the PCB to the case.

## Why it matters
Software engineers and data practitioners should care because this project demonstrates a full-stack hardware/software integration, showcasing how CAD/CAM workflows (Rhino $\rightarrow$ Fusion 360 $\rightarrow$ CNC) can be paired with algorithmic design (OCaml $\rightarrow$ SDF $\rightarrow$ Marching Squares) to create a tangible, high-quality product.
