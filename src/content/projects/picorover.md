---
title: PicoRover
year: 2026
order: 50
type: Personal
tags:
- Embedded Systems
- Robotics
- Analog Electronics
summary: A small rover with a hand-soldered H-bridge and a chassis I designed in CAD.
intro: PicoRover is a small Arduino-controlled rover I built around a chassis I designed in CAD.
source: https://github.com/aidanwl/PicoRover
---

To drive the rover forward and backward, I needed a way to reverse the voltage across the DC motors. I soldered an H-bridge by hand so the motors could run in either direction from a single supply. I wrote a short Arduino program that selects which pair of switches conducts, reversing the current through the motor when the direction changes.
