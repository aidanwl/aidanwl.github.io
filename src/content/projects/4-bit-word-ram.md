---
title: 4-Bit Word RAM
year: 2025
order: 130
type: Coursework
tags:
- Digital Logic
- Computer Architecture
summary: A Moore state machine controls read and write operations on a 2114 SRAM chip.
intro: I built a memory circuit that saves the positions of eight switches and recalls the pattern on a row of LEDs.
gallery:
- src: /assets/RAM-breadboard.png
  alt: Memory board with the 2114 SRAM, switches and registers labeled
- src: /assets/RAM-FBD.png
  alt: Block diagram showing the data and control paths for the SRAM
files:
- label: Report
  href: /reports/RAM-Report.pdf
---

The 2114 SRAM chip I used for [ECE 150, Digital Logic Design](https://cooper.edu/engineering/courses/electrical-and-computer-engineering-undergraduate/ece-150) stores only four bits at each address. To save all eight switch positions with one button press, I designed a Moore state machine that splits the byte into two words and writes them to separate addresses. A read reverses the process, loading both words into registers so the LEDs can display the full byte at once.

I tested the circuit by saving a pattern, waiting for the completion tone, and changing the switches before pressing Read. That way, I could tell immediately whether the LEDs were showing the stored value or the current switch positions.
