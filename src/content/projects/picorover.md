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
intro: PicoRover is a small Arduino-controlled rover with a hand-built motor control circuit.
source: https://github.com/aidanwl/PicoRover
---

I started PicoRover mostly out of boredom and figured building a small rover would be a fun way to spend my free time. I designed the chassis in CAD, assembled the electronics, and wrote a simple Arduino program to control its movement.

The main electronics component of the project was an H-bridge circuit that I built and soldered by hand. By selectively turning on opposing pairs of MOSFETs, the circuit reverses the polarity of the voltage across the DC motors, allowing the rover to move in either direction.

I've documented some of the issues I encountered during development, along with the design files and source code, in the GitHub repository linked above.
