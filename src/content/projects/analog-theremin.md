---
title: Analog Theremin
year: 2026
order: 20
type: Coursework
tags:
- Analog Electronics
- Signal Processing
summary: An analog theremin built using two 100 kHz oscillators and capacitive sensing.
intro: An analog musical instrument that uses capacitive sensing to control pitch through the proximity of a player’s hand to an antenna.
files:
- label: Project Report
  href: /reports/Theremin-Report.pdf
---

As part of ECE 291, Sophomore EE Projects, Lucas Teichmann, Natesh Garg, and I built an analog theremin, a musical instrument played without physical contact. The project served as a hands-on introduction to analog circuit design, bringing together concepts such as oscillation, capacitive sensing, signal mixing, filtering, and amplification in a single working system.

The theremin operates using two oscillators tuned to approximately 100 kHz. One serves as a fixed-frequency reference, while the other varies in frequency with changes in capacitance at the antenna. By combining the two signals and passing the resulting waveform through an envelope detector, we recovered an audio signal at the difference between their frequencies. We then filtered and amplified this signal to drive a speaker.

To characterize the performance of the instrument, we used an oscilloscope to examine the signals at each stage of the circuit and compared our measurements with theoretical predictions and LTspice simulations. We also investigated the relationship between hand position and pitch. Moving a hand from 16 cm to 0.5 cm away from the antenna increased the output frequency from 162 Hz to 1,234 Hz, spanning nearly three octaves.

The full project report below provides a more detailed analysis of the circuit design, underlying theory, LTspice simulations, and experimental measurements.
