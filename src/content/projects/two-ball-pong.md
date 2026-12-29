---
title: Two-Ball Pong
year: 2025
order: 110
type: Coursework
tags:
- Digital Logic
summary: A two-ball version of Pong built with discrete logic chips and an LED matrix.
intro: A hardware implementation of Pong featuring two independently moving balls, player-controlled paddles, and variable game speed.
gallery:
- src: /assets/PONG-FBD.png
  alt: Functional block diagram of the game.
- src: /assets/PONG-breadboard.png
  alt: Breadboard implementation with labeled functional modules.
- src: /assets/PONG-front.png
  alt: LED matrix displaying both balls and player paddles.
files:
- label: Project report
  href: /reports/Pong-Report.pdf
- label: Project poster
  href: /assets/Pong-Promo.png
---

For our final project in ECE 150 (Digital Logic Design), Thomas George, Sophia Klymchuk, Eugene Wang, and I developed a variation of Pong with two balls in play simultaneously. We designed and simulated the game circuitry in Logisim before implementing it entirely in hardware using discrete logic ICs and a 10 × 25 LED matrix.

We represented each ball’s horizontal and vertical positions using separate counters and multiplexed their outputs to share a single display. By switching between the two sets of coordinates at a sufficiently high frequency, we relied on persistence of vision to make both balls appear simultaneously. A separate game clock controlled ball movement, allowing us to increase the speed of play as rallies progressed without affecting the display refresh rate.

We implemented additional logic to handle paddle movement, collision detection, scoring, and initialization between rounds. Each player controlled their paddle using two debounced push buttons, with their score displayed in binary on a separate set of LEDs.

While the paddle controls operated as intended, the final prototype exhibited intermittent issues with ball visibility and collision detection. We verified the position counters and isolated several wiring errors, although some display issues remained unresolved.

The accompanying report details the circuit design, implementation, and troubleshooting process. The original project poster is also included below.
