---
title: Two-Ball Pong
year: 2025
order: 110
type: Coursework
tags:
- Digital Logic
summary: A two-ball version of Pong built with discrete logic chips and an LED matrix.
intro: Our team built a version of Pong with two balls in play, using discrete logic chips and a single LED matrix.
gallery:
- src: /assets/PONG-FBD.png
  alt: Block diagram of the two balls, paddles, display and scoring logic
- src: /assets/PONG-breadboard.png
  alt: The wiring divided into functional modules
- src: /assets/PONG-front.png
  alt: Two balls and paddles on the LED display
files:
- label: Report
  href: /reports/Pong-Report.pdf
- label: Poster
  href: /assets/Pong-Promo.png
---

For [ECE 150, Digital Logic Design](https://cooper.edu/engineering/courses/electrical-and-computer-engineering-undergraduate/ece-150), the four of us had to make two balls move independently while sharing one display. We gave each ball its own position counters and collision logic. A multiplexer switched between their coordinates fast enough for both balls to appear on screen together.

We used a separate clock for movement so we could adjust the pace of the game without changing the display refresh rate. During testing, a ball would occasionally disappear for several clock cycles. While it was missing, it couldn’t trigger a reset. We suspected a wiring problem in the display decoders, but the fault remained unresolved in the final prototype.
