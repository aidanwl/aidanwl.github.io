---
title: Automated Waste Sorter
year: 2025
order: 140
type: Coursework
tags:
- Embedded Systems
- Robotics
summary: A conveyor that sorts organic and inorganic waste using a CO₂ sensor.
intro: Our team built a conveyor that uses changes in CO₂ concentration to sort decomposing fruit and plastic into separate bins.
gallery:
- src: /assets/Sensor-Disect.png
  alt: The conveyor, sorting flap, fans, sensor and bins
- src: /assets/Sensor-Comic.png
  alt: Illustrated sequence for sorting organic and inorganic materials
- src: /assets/Sensor-Presentation.png
  alt: The assembled sorter with an apple on the belt
files:
- label: Background research
  href: /reports/Sensor-Background-Research-Report.pdf
- label: Final report
  href: /reports/Sensor-Final-Report.pdf
- label: Poster
  href: /assets/Sensor-Poster.png
---

For [EID 101](https://cooper.edu/engineering/courses/interdisciplinary-engineering-undergraduate/eid-101), our team of five tested a simple idea. Decomposing fruit releases CO₂, so we expected the concentration inside an enclosed chamber to rise more for fruit than for plastic. I programmed the Arduino to move each item into a sensing chamber, read the sensor, and position a motorized flap to guide the item into a bin.

A fixed CO₂ threshold gave inconsistent results as the room’s background concentration drifted. We switched to measuring the change in concentration while each item was inside the chamber. In the final trials, the prototype sorted 55% of the fruit and 70% of the plastic correctly. Fruit at different stages of decomposition released different amounts of CO₂, which made a single cutoff unreliable.
