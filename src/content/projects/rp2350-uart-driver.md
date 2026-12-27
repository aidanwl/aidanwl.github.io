---
title: RP2350 UART Driver
year: 2026
order: 80
type: Research
tags:
- Embedded Systems
summary: A bare-metal UART driver written in C using the RP2350’s hardware registers.
intro: I wrote a C driver for the Raspberry Pi Pico 2 so firmware can exchange serial data with other devices through the RP2350’s UART.
source: https://github.com/aidanwl/rp2350-uart-driver
---

For two devices to communicate over UART, they have to agree on how fast to send each bit. I used the Pico SDK to read the peripheral clock frequency, then calculated the integer and fractional divisors needed for the requested baud rate. The driver writes those values directly to the UART registers and configures each frame for eight data bits, no parity, and one stop bit.

Once the link is configured, the driver can send bytes or strings and receive one byte at a time. A read normally waits for a byte to arrive. I added a separate check for incoming data so a program can keep doing other work while the line is quiet.
