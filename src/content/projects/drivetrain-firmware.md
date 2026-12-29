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
intro: As part of Cooper’s Autonomy Lab, I develop embedded firmware for the drivetrain of an autonomous vehicle being built for the Intelligent Ground Vehicle Competition (IGVC).
source: https://github.com/hoseony/AutonomyLab-Firmware/pull/8
files:
- label: Fall 2026 project report
  href: /reports/IGVC-Drivetrain-Fall-2026.pdf
---

During the fall of 2026, I worked alongside Hoseon Yu and Tanzeem Hasan to develop the motor control and sensing subsystem for our autonomous vehicle. Our goal was to establish an interface between the vehicle’s high-level navigation software and its physical drivetrain, allowing the vehicle to control its motors and monitor their motion. We chose to develop our peripheral drivers at the register level to gain a deeper understanding of the RP2350’s architecture and exercise greater control over hardware configuration and timing.

My work focused on developing low-level drivers in C for the RP2350 microcontroller. I implemented a driver for the Cytron MD30C motor controller, using pulse-width modulation (PWM) to regulate motor output. I also developed an interface for the EMS22A absolute encoder using the RP2350’s programmable I/O (PIO) to acquire and validate steering position measurements.

To test these components together, I integrated our drivers into a FreeRTOS application that used the absolute encoder as a throttle while an incremental encoder measured motor speed and direction. We successfully demonstrated bidirectional motor operation and monitored motor behavior in real time over USB serial.

The subsystem currently operates in an open-loop configuration. Future work includes implementing closed-loop speed control using encoder feedback and establishing CAN communication with the vehicle’s central controller.

The report below documents our firmware architecture, hardware configuration, experimental results, and individual contributions throughout the Fall 2026 semester.
