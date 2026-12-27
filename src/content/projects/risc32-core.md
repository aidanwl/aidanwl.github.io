---
title: RISC32-Core
year: 2026
order: 70
type: Coursework
tags:
- Computer Architecture
- Digital Logic
summary: A 32-bit CPU with a custom ISA, a five-stage pipeline, and split L1 caches.
intro: Lucas Teichmann and I designed a 32-bit processor and its instruction set for ECE 251.
source: https://github.com/aidanwl/risc32-core
files:
- label: Instruction set reference
  href: /reports/RISC32-ISA.pdf
---

Our goal was to keep several instructions moving through the processor at once. We implemented a five-stage pipeline in SystemVerilog so the CPU could fetch one instruction while an earlier one was still executing. To let an instruction fetch and a data access happen in the same cycle, we built separate, direct-mapped L1 caches for instructions and data.

The harder case is when consecutive instructions depend on each other. If an addition computes an address and the next instruction loads from it, the load needs the sum before it reaches the register file. We added forwarding paths to send results directly between pipeline stages. If the value is still being computed, the processor stalls until it becomes available.
