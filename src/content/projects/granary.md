---
title: Granary
year: 2026
order: 40
type: Personal
tags:
- Systems & Networking
status: Ongoing
summary: My homelab, where I experiment with Linux, networking, and self-hosting.
intro: Granary is my personal homelab, built around a home server running NixOS.
---

I originally started Granary because I wanted a better way to store and access my files without paying for additional cloud storage. I wasn't particularly interested in spending money on a dedicated NAS either, so I decided to repurpose a Lenovo ThinkCentre M900 Tiny and a few hard drives I had lying around. I was also interested in learning Nix at the time, which made this a good opportunity to try out NixOS. As I discovered what else I could do with a general-purpose server, Granary gradually evolved from a storage solution into a homelab where I could experiment with networking, self-hosting, and systems administration.

One of the things that drew me to NixOS was its declarative approach to system configuration. I could define packages, services, networking, and user environments in configuration files, making it easier to reproduce my setup and roll back changes when experimenting. I've since extended this approach to my other Linux machines, sharing common configurations while maintaining hardware-specific settings for each device.

Since I don't always need the server running, I wanted a way to turn it on and access it remotely. I configured a Raspberry Pi to act as a low-power intermediary, allowing me to wake the server using Wake-on-LAN and connect to it over SSH once it boots. I also set up remote shutdown, giving me control over the server's power state while away from home.

Granary is an ongoing project that continues to evolve alongside my interests and the things I find useful to host myself.
