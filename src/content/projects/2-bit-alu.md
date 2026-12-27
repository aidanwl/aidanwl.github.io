---
title: 2-Bit ALU
year: 2025
order: 120
type: Coursework
tags:
- Digital Logic
- Computer Architecture
summary: Eight arithmetic and logic operations implemented with gates and multiplexers.
intro: I built a two-bit arithmetic logic unit on a breadboard to see how a processor selects between arithmetic and logic operations.
gallery:
- src: /assets/ALU-breadboard.png
  alt: The breadboard with the input and output wiring labeled
- src: /assets/ALU-operation-table.png
  alt: Table of the eight operations supported by the ALU
files:
- label: Report
  href: /reports/ALU-Report.pdf
---

For [ECE 150, Digital Logic Design](https://cooper.edu/engineering/courses/electrical-and-computer-engineering-undergraduate/ece-150), I designed the circuit to perform eight operations on two-bit inputs. Switches set the inputs and a four-bit operation code. The logic gates compute several results in parallel, and multiplexers use the code to select which result appears on the LEDs.

The adder illustrates how the circuit can scale. I connected two one-bit adders so the first passes its carry to the second. I also left the carry input and output accessible on the breadboard, allowing two copies of the circuit to be linked the same way for four-bit addition.
