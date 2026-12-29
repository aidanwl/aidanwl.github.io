---
title: Automated Waste Sorter
year: 2025
order: 140
type: Coursework
tags:
- Embedded Systems
- Robotics
summary: A conveyor that sorts organic and inorganic waste using a CO₂ sensor.
intro: An automated waste sorting prototype that uses changes in carbon dioxide concentration to distinguish organic waste from inorganic materials.
gallery:
- src: /assets/Sensor-Disect.png
  alt: Labeled diagram of the conveyor, sensing chamber, and sorting mechanism.
- src: /assets/Sensor-Comic.png
  alt: Illustrated sorting sequence for organic and inorganic materials.
- src: /assets/Sensor-Presentation.png
  alt: Assembled prototype with an apple on the conveyor belt.
files:
- label: Background research report
  href: /reports/Sensor-Background-Research-Report.pdf
- label: Final report
  href: /reports/Sensor-Final-Report.pdf
- label: Project poster
  href: /assets/Sensor-Poster.png
---

For EID 101 (Engineering Design), I worked in a multidisciplinary team of five to develop a prototype for automating the separation of organic and inorganic waste. Inspired by the ability of scavengers to locate decomposing matter through chemical signals, we investigated whether the CO₂ released during decomposition could be used to identify organic waste.

I programmed an Arduino microcontroller to coordinate the conveyor belt, sensor readings, and motorized sorting mechanism. Each item passes into an enclosed sensing chamber, where its effect on the CO₂ concentration is measured. Based on the resulting classification, a servo-controlled flap directs the item into one of two collection bins.

Our initial approach relied on a fixed CO₂ concentration threshold. During testing, we found that fluctuations in ambient CO₂ levels and the sensor’s slow response time made this approach unreliable. We subsequently modified the algorithm to measure the relative change in CO₂ concentration over a fixed interval and incorporated fans to ventilate the chamber between measurements.

In our final trials, the prototype correctly classified 55% of fruit samples and 70% of plastic samples, with a processing time of approximately one minute per item. Differences in CO₂ emissions between fruits at varying stages of decomposition remained a significant limitation of the design.

The accompanying reports document our background research, design process, prototype development, and experimental results.
