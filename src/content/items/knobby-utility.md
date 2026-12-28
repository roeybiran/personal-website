---
type: app
title: Knobby
tagline: Volume and brightness control with Vim keys
date: 2023-07-11
visible: true
order: 6
media:
  type: image
  src: ../item-media/knobby-window.png
stack:
  - AppKit
  - Swift
links:
  - label: GitHub
    url: https://github.com/roeybiran/Knobby
    kind: github
---

Knobby is for people whose hands never leave the middle of the keyboard. Open it with a shortcut and change the volume or brightness with the keys Vim uses to move around: H and L turn it down and up, J drops it to zero, and K takes it all the way.

It shows every sound output and display you have connected, and Tab moves between them. Plug in headphones or another monitor and the list updates by itself.

Apple doesn't offer developers a way to set a display's brightness, so Knobby uses the one built into macOS for its own use. If a display can't be controlled that way, Knobby leaves it out instead of showing a slider that does nothing.

## The icon

Two sliders, one for each thing the app controls, with knobs of brushed metal like the ones on an old stereo. I designed it from scratch, then redrew it in layers for macOS Tahoe.

![Knobby's original app icon: two sliders with brushed metal knobs](../iconography/media/knobby-icon.png)
![The Knobby icon redrawn in layers for macOS Tahoe](../iconography/media/knobby-icon-2.png)
![The Knobby icon in dark mode](../iconography/media/knobby-icon-5.png)
![The Knobby icon with a purple tint](../iconography/media/knobby-icon-8.png)

Knobby is free and open source.
