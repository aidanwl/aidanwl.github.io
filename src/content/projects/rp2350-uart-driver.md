---
title: RP2350 UART Driver
year: 2026
order: 80
type: Research
tags:
- Embedded Systems
summary: A register-level UART driver written in C for the RP2350.
intro: A UART driver developed in C for the RP2350 microcontroller to support bidirectional serial communication.
source: https://github.com/aidanwl/rp2350-uart-driver
files:
- label: Spring 2026 project report
  href: /reports/RP2350-UART-Report.pdf
---

During the spring of 2026, my work in Cooper’s Autonomy Lab focused on developing a foundation in embedded firmware and communication protocols. Having primarily worked with the Raspberry Pi Pico SDK up to this point, I wanted to better understand how its peripheral libraries interacted with the underlying hardware.

To explore this, I developed a driver for the RP2350’s UART peripheral using its memory-mapped registers. I implemented the initialization routines to configure the baud rate, frame format, and transmit and receive buffers. The driver calculates the integer and fractional baud rate divisors from the peripheral clock frequency and uses polling to monitor the status of the hardware FIFOs. I retained the Pico SDK for GPIO configuration and clock frequency retrieval.

I verified the driver’s transmit and receive functionality by establishing bidirectional communication between two microcontrollers. During testing, I used an oscilloscope to examine the transmitted signal and OpenOCD and GDB to inspect register values during execution. I then used a logic analyzer to capture and decode the UART signals, confirming that the baud rate and frame format were correctly configured and that both devices received the expected data.

The report below documents my development and debugging workflow, the UART implementation, and the measurements used to verify its operation.
