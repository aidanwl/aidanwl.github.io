---
title: 2-Bit ALU
year: 2025
order: 120
type: Coursework
tags:
- Digital Logic
- Computer Architecture
summary: Eight arithmetic and logic operations implemented with gates and multiplexers.
intro: A two-bit arithmetic logic unit (ALU) designed and implemented using discrete combinational logic.
gallery:
- src: /assets/ALU-breadboard.png
  alt: Breadboard implementation with labeled logic gates and signal paths.
- src: /assets/ALU-operation-table.png
  alt: Operation codes and corresponding ALU functions.
files:
- label: Project report
  href: /reports/ALU-Report.pdf
---

For my first project in ECE 150 (Digital Logic Design), I designed and implemented an arithmetic logic unit capable of performing eight operations, including binary addition, two’s complement subtraction, logical shifting, and bitwise operations. The circuit accepts two 2-bit operands and a 4-bit operation code, with multiplexers selecting the appropriate result for display on the output LEDs.

I began by constructing truth tables for each operation and simplifying the resulting Boolean expressions using Karnaugh maps. To reduce the number of logic gates required, I identified common expressions across operations and reused intermediate signals throughout the circuit. For example, I used XOR gates controlled by the operation code to selectively invert one operand, allowing addition and subtraction to share the same adder circuitry.

I also designed the ALU to support larger operand widths by exposing its carry-in and carry-out signals. This allows multiple two-bit units to be cascaded for operations requiring carry propagation.

The accompanying report documents the Boolean derivations, circuit schematics, hardware optimizations, and physical implementation.
