---
type: app
title: Syphon
date: 2024-09-09
visible: true
order: 2
tagline: Fuzzy App Switching
media:
  type: image
  src: ../item-media/syphon-window.png
stack:
  - AppKit
  - Swift
  - SwiftUI
links:
  - label: Visit
    url: https://syphon.roeybiran.com
    kind: site
---

The Mac's app switcher shows a row of icons and asks you to tab through them. That works with five apps open. With twenty, you're counting icons. It also can't show windows, or open an app that isn't running.

Syphon replaces it with a list you can type into. Hold the shortcut, type a letter or two, let go. It covers apps, their windows, recent documents and apps that aren't open yet.

It looks simpler than my other app, Finbar, and it's far more complex. Finbar reads one app's menus when you ask. Syphon has to know about every app and window, all the time.

## Knowing what a window is

macOS has no reliable list of the windows a person would call windows. Ask for them and you also get invisible ones, tiny helper panels and system overlays. Syphon checks each one's role, size, layer and transparency before showing it.

It then listens for windows opening, closing, minimizing and changing title in every running app. Those notifications aren't dependable either, so Syphon compares its own list with the real one whenever something changes, or when you switch Spaces.

## Moving the selection

Say you're tabbing forward and minimize the selected window. What should be selected next?

Keeping the same position in the list seems right, but the minimized window may have moved to another group, so you could land on it again or skip its siblings. Going backward is easy. Going forward needed its own rules: try the next window of the same app, then the next item in the old order, then the last one left. I wrote the rules down with the cases that break them, and each case became a test.

## One keystroke

Hold down the last letter of your search and Syphon opens the top result, saving you a press of Return. The catch is that your finger is still on the key. macOS keeps repeating it, and the app you just opened beeps at every repeat. So after its window closes, Syphon stays around just long enough to swallow the repeats until you let go.

## Starting over on the design

Version 1.1 replaced the whole interface with a vertical outline, with windows listed under their apps. Names are easier to scan in a column than along a row, and there's room for the things an icon can't tell you.

## The icon

A siphon is also a way to brew coffee, and that's what the icon shows. Colorful little app icons float in the glass, and the one you want drips out at the bottom. The metal collar is engraved with ⌘⇥, the shortcut the app takes over. I designed it from scratch, and later redrew it in layers for macOS Tahoe.

![Syphon's original app icon: a coffee siphon with small app icons floating in the glass](../iconography/media/syphon-icon.png)
![The Syphon icon redrawn in layers for macOS Tahoe](../iconography/media/syphon-icon-2.png)
![The Syphon icon in dark mode](../iconography/media/syphon-icon-5.png)
![The Syphon icon with a purple tint](../iconography/media/syphon-icon-8.png)

Syphon is backed by about 700 tests, with more than twice as much test code as app code.
