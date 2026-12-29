---
title: 4-Bit Word RAM
year: 2025
order: 130
type: Coursework
tags:
- Digital Logic
- Computer Architecture
summary: A Moore state machine controls read and write operations on a 2114 SRAM chip.
intro: A sequential logic circuit designed to store and retrieve 8-bit data using a single 4-bit-wide static RAM (SRAM) chip.
gallery:
- src: /assets/RAM-breadboard.png
  alt: Breadboard implementation with labeled components and functional blocks.
- src: /assets/RAM-FBD.png
  alt: Functional block diagram illustrating the memory and control circuitry.
files:
- label: Project report
  href: /reports/RAM-Report.pdf
---

For my second project in ECE 150 (Digital Logic Design), I designed a memory circuit around the 2114 SRAM chip. Since each memory address stores only four bits, writing an entire byte required splitting the input into two 4-bit words and storing them at separate addresses.

To coordinate these operations, I implemented a six-state Moore finite-state machine using D flip-flops and combinational logic. The state machine sequences the address, chip select, and write enable signals according to the selected operation. During a read cycle, the two words are loaded into separate parallel-output registers, allowing the complete byte to be displayed simultaneously on an array of LEDs.

I also implemented button debouncing using capacitors and Schmitt triggers, along with additional logic to prevent subsequent button presses from interrupting an active memory operation. A speaker and indicator LEDs provide feedback upon completion of each read or write cycle.

The accompanying report includes the state transition diagrams, Boolean expressions, circuit schematics, and physical implementation.
