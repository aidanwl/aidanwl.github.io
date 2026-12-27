---
title: IGVC Drivetrain
year: 2026
order: 30
type: Research
tags:
- Embedded Systems
- Robotics
status: Ongoing
summary: Low-level C firmware to drive motors and read encoders in Cooper’s Autonomy Lab.
intro: I write motor control firmware for the autonomous vehicle that Cooper’s Autonomy Lab is building for the Intelligent Ground Vehicle Competition (IGVC).
source: https://github.com/hoseony/AutonomyLab-Firmware/pull/8
---

To test the drivetrain independently of the rest of the vehicle, we set up a DC motor and two encoders on the bench. We used an absolute encoder as a hand-operated throttle and an incremental encoder to measure the speed and direction of the motor shaft.

I wrote the C firmware that reads the throttle’s position through the RP2350’s programmable I/O. After checking the encoder’s status and parity bits, the firmware uses the angle to set the motor’s direction and PWM duty cycle.

We ran the motor in both directions and monitored shaft speed over a serial connection. In this open-loop test, only the throttle position determined the motor command. The next step is to use the measured speed to compensate for changes in load.
