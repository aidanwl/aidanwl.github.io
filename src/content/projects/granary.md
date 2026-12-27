---
title: Granary
year: 2026
order: 40
type: Personal
tags:
- Systems & Networking
status: Ongoing
summary: My homelab, where I experiment with Linux, networking, and self-hosting.
intro: Granary is my home server and the center of my homelab. I use it to experiment with Linux, networking, and self-hosting.
---

I wanted to be able to turn Granary on from my laptop even when I was away from home. A Raspberry Pi stays online and sends a Wake-on-LAN packet when I want to start the server. Once Granary boots, I can log in over SSH.

During testing, the server would sometimes receive a request over Ethernet and send its reply over Wi-Fi. I adjusted the network routes in NixOS to keep local traffic on Ethernet and made the change persistent. I then shut Granary down, woke it remotely, and confirmed I could log back in without reconfiguring the network.
