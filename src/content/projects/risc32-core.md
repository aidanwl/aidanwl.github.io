---
title: RISC32-Core
year: 2026
order: 70
type: Coursework
tags:
- Computer Architecture
- Digital Logic
summary: A 32-bit CPU with a custom ISA, a five-stage pipeline, and split L1 caches.
intro: A 32-bit pipelined RISC processor implemented in SystemVerilog with a custom instruction set architecture (ISA).
source: https://github.com/aidanwl/risc32-core
files:
- label: Instruction set reference
  href: /reports/RISC32-ISA.pdf
---

As part of our final project for ECE 251 (Computer Architecture), Lucas Teichmann and I designed and implemented a 32-bit processor in SystemVerilog. Drawing inspiration from the MIPS and ARM architectures, we developed a custom ISA consisting of 20 instructions, three primary instruction formats, 30 general-purpose registers, a link register, and a zero register.

I began by implementing a single-cycle processor, designing the datapath, control unit, and individual hardware modules around our instruction set. I then extended this implementation to support a five-stage pipeline, dividing instruction execution into fetch, decode, execute, memory access, and write-back stages.

A significant portion of the pipelined implementation involved handling data hazards, which arise when an instruction depends on the result of an earlier instruction still in the pipeline. I implemented forwarding logic to resolve these dependencies wherever possible, along with a hazard detection unit to introduce stalls when necessary, particularly in the case of load-use hazards.

I also integrated the processor with separate, direct-mapped L1 instruction and data caches developed by Lucas, allowing concurrent instruction fetches and data accesses. To facilitate testing, Lucas developed a Python assembler that translates our assembly programs into machine code for execution in simulation.

The ISA reference sheet below documents the architecture’s instruction formats, encodings, and execution semantics. Further implementation details, timing diagrams, and example programs are available in the GitHub repository.
