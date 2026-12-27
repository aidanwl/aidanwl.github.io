---
title: Gravitational Simulation
year: 2026
order: 90
type: Coursework
tags:
- Simulation
- Software
summary: An interactive orbit simulator written in C using Verlet integration and raylib.
intro: This interactive simulation lets you add a planet, set its starting velocity, and watch how its path changes under gravity.
source: https://github.com/aidanwl/nbody-sim
---

Lucas Teichmann and I built the simulator in C for ECE 160 to explore how several bodies affect one another’s orbits. Adding a planet changes the gravitational forces on every body already on screen, so the simulator recalculates each body’s acceleration at every time step.

We use Verlet integration to update the positions and raylib to draw the trajectories. For a simple comparison, start with just a star and a planet in a nearly circular orbit. Run the simulation again from the same position with a slightly lower sideways speed. The planet now swings closer to the star and follows a more elongated orbit.
