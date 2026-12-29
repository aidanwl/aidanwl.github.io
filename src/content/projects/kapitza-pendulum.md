---
title: Kapitza Pendulum
year: 2026
order: 100
type: Coursework
tags:
- Simulation
summary: A Python simulation of how a vibrating pivot can stabilize an inverted pendulum.
intro: A numerical investigation of the dynamic stabilization of an inverted pendulum through high-frequency vertical oscillations of its pivot.
files:
- label: Project report
  href: /reports/Kapitza-Pendulum.pdf
- label: Simulation code
  href: /code/kp_simulation.py
gallery:
- src: /assets/Kapitza-Comparison.webp
  alt: Comparison of pendulum motion under weak and strong driving.
- src: /assets/Kapitza-Detail.webp
  alt: Detailed view of the stabilized oscillations about the inverted equilibrium.
---

For PH 112 (Physics I: Mechanics), I investigated the behavior of the Kapitza pendulum, a variation of the simple pendulum in which the pivot oscillates vertically. Under ordinary conditions, the inverted position is an unstable equilibrium. However, sufficiently rapid oscillations of the pivot can stabilize the pendulum in this position.

I derived the nonlinear equation of motion using Newton’s second law and implemented a fourth-order Runge–Kutta (RK4) solver in Python. To investigate how the amplitude and frequency of the driving motion affected stability, I simulated the pendulum’s response to a small initial displacement from the inverted position under several driving conditions.

With a driving amplitude of 3 cm and an angular frequency of 40 rad/s, the pendulum fell away from the inverted position. Increasing these parameters to 8 cm and 80 rad/s produced bounded oscillations within approximately 0.1 radians of the inverted equilibrium throughout the ten-second simulation.

The plots below compare the two driving conditions and provide a closer look at the stabilized motion, where the high-frequency oscillations induced by the pivot are superimposed on the slower oscillations of the pendulum.
