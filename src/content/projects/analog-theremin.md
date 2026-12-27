---
title: Analog Theremin
year: 2026
order: 20
type: Coursework
tags:
- Analog Electronics
- Signal Processing
summary: An analog theremin built using two 100 kHz oscillators and capacitive sensing.
intro: We built a theremin that lets you control the pitch of a note by moving your hand near an antenna.
files:
- label: Project report
  href: /reports/Theremin-Report.pdf
---

For ECE 291, Lucas Teichmann, Natesh Garg, and I used two oscillators to turn a small change in capacitance into an audible change in pitch. Both oscillators run near 100 kHz. One provides a fixed reference. The antenna forms part of the second oscillator, so bringing a hand closer changes its capacitance and shifts its frequency.

The difference between those frequencies falls in the audio range. We mixed the two signals, recovered the difference frequency with an envelope detector, then filtered and amplified the signal to drive a speaker.

To see how much control a player had over the pitch, we measured the output at ten hand positions with an oscilloscope. Moving from 16 cm to 0.5 cm raised the pitch from 162 Hz to 1,234 Hz, nearly three octaves. A small movement had the greatest effect close to the antenna.
