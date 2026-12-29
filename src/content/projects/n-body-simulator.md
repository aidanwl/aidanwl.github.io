---
title: Gravitational Simulation
year: 2026
order: 90
type: Coursework
tags:
- Simulation
- Software
summary: An interactive orbit simulator written in C using Verlet integration and raylib.
intro: A two-dimensional gravitational simulator that models the motion of multiple celestial bodies under Newtonian gravity.
source: https://github.com/aidanwl/nbody-sim
---

For our final project in ECE 160, Lucas Teichmann and I developed an interactive gravitational simulator in C. Our goal was to visualize how the initial conditions of a gravitational system influence its evolution, from stable planetary orbits to more chaotic interactions between multiple bodies.

I implemented the simulation using Verlet integration to numerically solve the equations of motion. At each time step, the simulator calculates the gravitational acceleration of each body due to every other body in the system and updates their positions accordingly.

Using raylib, I developed a graphical interface that allows users to create and modify celestial bodies, adjust the simulation speed, and visualize individual trajectories in real time. This makes it possible to observe how changes in mass, position, and velocity affect the orbital behavior of the system.
