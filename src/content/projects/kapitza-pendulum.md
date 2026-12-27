---
title: Kapitza Pendulum
year: 2026
order: 100
type: Coursework
tags:
- Simulation
summary: A Python simulation of how a vibrating pivot can stabilize an inverted pendulum.
intro: A Kapitza pendulum can balance upside down when its pivot vibrates up and down. I simulated how that balance depends on the motion of the pivot.
files:
- label: Project report
  href: /reports/Kapitza-Pendulum.pdf
- label: Simulation code
  href: /code/kp_simulation.py
gallery:
- src: /assets/Kapitza-Comparison.webp
  alt: Pendulum angle over ten seconds under weak and strong driving. Only the stronger drive keeps the angle near π.
- src: /assets/Kapitza-Detail.webp
  alt: Close-up of the small oscillations around π radians under strong driving.
---

For PH 112, I derived the pendulum’s equation of motion and solved it in Python using the fourth-order Runge–Kutta method. To test whether the pendulum would stay upright after a small disturbance, I started it 0.1 radians away from the inverted position and tracked its angle for ten seconds.

With a driving amplitude of 3 cm and an angular frequency of 40 rad/s, the pendulum fell away from the top. At 8 cm and 80 rad/s, it stayed within about 0.1 radians of upright for the full ten seconds. The close-up below shows how the pendulum continued to swing slowly about the top even as it vibrated with the pivot.
